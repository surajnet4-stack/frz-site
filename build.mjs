// Assembles the category pages from src/ partials.
// Run: node build.mjs
// Pages: index.html (home), work.html (projects + "Next up"), deals.html (deals + contact).
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const PAGES = {
  "index.html": ["src/00-head.html", "src/header.html", "src/home.html", "src/footer.html"],
  "work.html": ["src/00-head.html", "src/header.html", "src/work.html", "src/footer.html"],
  "deals.html": ["src/00-head.html", "src/header.html", "src/deals.html", "src/footer.html"]
};

for (const [out, parts] of Object.entries(PAGES)) {
  let html = "";
  for (const p of parts) {
    if (!existsSync(p)) {
      console.error("MISSING partial:", p);
      process.exit(1);
    }
    let t = readFileSync(p, "utf8").replace(/\s+$/, "");
    if (p === "src/header.html") {
      // the shared header ends, then the page content opens <main id="main">
      html += t + "\n<main id=\"main\">\n";
      continue;
    }
    html += t + "\n";
  }
  writeFileSync(out, html);
  console.log("built", out, html.length, "chars");
}
