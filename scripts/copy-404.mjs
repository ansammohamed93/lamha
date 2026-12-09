import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["services", "work", "packages", "about", "reviews", "contact"];
const frames = ["zafaa", "dance", "veil", "henna", "ketab", "studio"];

for (const route of [...routes, ...frames.map((id) => `work/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + frames.length} route entries written`);
