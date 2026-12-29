// Empaqueta dist/ en un solo HTML que se abre con doble clic. Uso: npm run standalone
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const A = "dist/assets/";
const files = readdirSync(A);
const js = readFileSync(A + files.find((f) => f.endsWith(".js")), "utf8").replace(/<\/script/g, "<\\/script");
const css = readFileSync(A + files.find((f) => f.endsWith(".css")), "utf8");
const html = readFileSync("dist/index.html", "utf8")
  .replace(/<script type="module"[^>]*><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]*assets[^>]*>/, () => `<style>${css}</style>`)
  .replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g, "")
  .replace("</body>", () => `<script type="module">${js}</script></body>`);
writeFileSync("Plan-21K.html", html);
console.log(`Plan-21K.html: ${Math.round(html.length / 1024)} KB`);
