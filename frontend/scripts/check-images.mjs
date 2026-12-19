// Usage: npm run check:images            (removes products whose image doesn't load)
//        npm run check:images -- --dry   (only report)
// Checks every product image URL and rewrites src/data/products.js (and ../backend/data/products.js if present).
import { readFile, writeFile, copyFile, access } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const dry = process.argv.includes("--dry");
const file = path.resolve("src/data/products.js");
const backendFile = path.resolve("../backend/data/products.js");
const { products } = await import(pathToFileURL(file).href);

async function works(url) {
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000), headers: { "User-Agent": "Mozilla/5.0 image-check" } });
    const type = res.headers.get("content-type") ?? "";
    res.body?.cancel?.();
    return res.ok && type.startsWith("image/");
  } catch {
    return false;
  }
}

const results = new Array(products.length);
let next = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (next < products.length) {
      const i = next++;
      const ok = Boolean(products[i].image) && (await works(products[i].image));
      results[i] = ok;
      console.log(`${ok ? "OK  " : "DEAD"}  #${products[i].id} ${products[i].name}`);
    }
  })
);

const keep = products.filter((_, i) => results[i]);
console.log(`\n${keep.length} of ${products.length} products have a working image.`);
if (dry) process.exit(0);
if (keep.length === 0) { console.error("No images loaded (are you offline?). Nothing was changed."); process.exit(1); }

const out =
  "// Fallback product data, used when no backend is configured or it is unreachable.\n" +
  "export const products = " + JSON.stringify(keep, null, 2) + ";\n";
await copyFile(file, file + ".bak");
await writeFile(file, out);
console.log(`Wrote ${file} (backup: products.js.bak)`);
try { await access(backendFile); await copyFile(backendFile, backendFile + ".bak"); await writeFile(backendFile, out); console.log(`Wrote ${backendFile}`); } catch { /* no backend folder next to this one */ }
