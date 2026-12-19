import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import storeRoutes from "./routes/storeRoutes.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Folder with the built React site (the frontend's dist/ folder).
// Relative paths are resolved from the backend folder. Default: backend/public
const SITE_DIR = path.resolve(__dirname, "..", process.env.SITE_DIR || "public");
const hasSite = existsSync(path.join(SITE_DIR, "index.html"));

const app = express();

// Middleware
// CORS is only needed when the site runs separately (npm run dev on port 5173).
// When the backend serves the site, requests are same-origin.
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "business-ai-backend",
    message: "Server is working successfully!",
    ai: (process.env.AI_PROVIDER || "none").toLowerCase(),
    website: hasSite,
  });
});

// Test API route
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Your API is working perfectly!",
  });
});

// Store API: /api/products, /api/chat, /api/orders
app.use("/api", storeRoutes);

if (hasSite) {
  // Built files (JS, CSS, images). Vite puts hashed files in /assets, safe to cache long.
  app.use(
    express.static(SITE_DIR, {
      index: false,
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    })
  );

  // Any other page request gets index.html so the React app handles the route.
  app.use((req, res, next) => {
    const isPageRequest =
      req.method === "GET" && !req.path.startsWith("/api") && !path.extname(req.path);
    if (!isPageRequest) return next();

    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(SITE_DIR, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.send("Business AI Backend is running! (No website found, set SITE_DIR to your built frontend.)");
  });
}

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Start server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("Business AI Backend Started!");
  console.log(`Server:  http://localhost:${PORT}`);
  console.log(`Health:  http://localhost:${PORT}/health`);
  console.log(
    hasSite
      ? `Website: serving ${SITE_DIR}`
      : `Website: NOT found at ${SITE_DIR} (API only)`
  );
  console.log(`AI provider: ${(process.env.AI_PROVIDER || "none").toLowerCase()}`);
  console.log("--------------------------------");
});
