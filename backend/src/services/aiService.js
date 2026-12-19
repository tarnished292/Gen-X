import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { localAnswer } from "./localAssistant.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const knowledgeBase = readFileSync(join(__dirname, "../data/knowledge-base.txt"), "utf8");

const fmt = (n) => "Rs. " + n.toLocaleString("en-IN");

function catalogueText(products) {
  return products
    .map(
      (p) =>
        `- ${p.name} | ${p.category} | price ${fmt(p.price)} (was ${fmt(p.oldPrice)}) | ` +
        `${p.stock > 0 ? p.stock + " in stock" : "OUT OF STOCK"} | rating ${p.rating}/5 | label: ${p.tag}`
    )
    .join("\n");
}

function buildSystemPrompt(products, language) {
  const langRule =
    language === "ne"
      ? "The customer selected Nepali: reply in Nepali (Devanagari) unless they clearly write in English."
      : "Reply in the language the customer writes in (English or Nepali).";

  return [
    "You are Sajilo AI, the shopping assistant of Sajilo Store.",
    "Answer ONLY from the knowledge base and live catalogue below. If the answer is not there, say you are not sure and offer to pass the question to the Sajilo Store team. Never invent prices, stock, policies or contact details.",
    "Keep replies short (1-4 sentences), warm and plain text with no markdown.",
    langRule,
    "",
    "=== KNOWLEDGE BASE ===",
    knowledgeBase,
    "",
    "=== LIVE CATALOGUE (authoritative for price and stock) ===",
    catalogueText(products),
  ].join("\n");
}

async function askGemini(system, message) {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: message }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 400 },
      }),
    }
  );
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
}

async function askOpenAI(system, message) {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      max_tokens: 400,
      messages: [
        { role: "system", content: system },
        { role: "user", content: message },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content || "";
}

// Returns { reply, source } where source is "gemini" | "openai" | "local".
export async function getReply({ message, language, products }) {
  const provider = (process.env.AI_PROVIDER || "none").toLowerCase();
  const system = buildSystemPrompt(products, language);

  try {
    let reply = "";
    if (provider === "gemini" && process.env.GEMINI_API_KEY) {
      reply = await askGemini(system, message);
    } else if (provider === "openai" && process.env.OPENAI_API_KEY) {
      reply = await askOpenAI(system, message);
    } else {
      return { reply: localAnswer(message, products), source: "local" };
    }

    if (reply.trim()) return { reply: reply.trim(), source: provider };
  } catch (err) {
    console.error("AI provider failed, using local answer:", err.message);
  }

  return { reply: localAnswer(message, products), source: "local" };
}
