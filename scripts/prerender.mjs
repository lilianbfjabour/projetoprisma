// Depois do "vite build": abre cada página num Chrome sem tela, salva o HTML já montado
// (o que o Google lê melhor) e gera o sitemap.xml.
import http from "node:http";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { parseFrontmatter, isPublished, slugFromPath } from "../src/lib/frontmatter.js";

const SITE_URL = "https://www.projetoprisma.com.br";
const DIST = path.resolve("dist");
const ARTICLES_DIR = path.resolve("content/artigos");

// --- páginas a gerar ---------------------------------------------------------
const articles = [];
for (const file of (await fs.readdir(ARTICLES_DIR).catch(() => [])).filter((f) => f.endsWith(".md") && !f.startsWith("_"))) {
  const { data } = parseFrontmatter(await fs.readFile(path.join(ARTICLES_DIR, file), "utf8"));
  if (isPublished(data)) articles.push({ slug: slugFromPath(file), date: data.atualizado || data.data || "" });
}
const routes = [
  { path: "/", priority: "1.0" },
  { path: "/artigos", priority: "0.8" },
  ...articles.map((a) => ({ path: `/artigos/${a.slug}`, priority: "0.7", lastmod: a.date })),
  { path: "/politica-de-privacidade", priority: "0.2" },
];

// --- servidor local do build ---------------------------------------------------
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webp": "image/webp", ".txt": "text/plain", ".xml": "application/xml" };
const shell = await fs.readFile(path.join(DIST, "index.html"));
const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = path.join(DIST, url);
  if (file.startsWith(DIST) && existsSync(file) && (await fs.stat(file)).isFile()) {
    res.writeHead(200, { "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream" });
    return res.end(await fs.readFile(file));
  }
  res.writeHead(200, { "content-type": "text/html" });
  res.end(shell); // SPA: qualquer rota devolve o index
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;

// --- gerar as páginas ---------------------------------------------------------
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  page.on("pageerror", (e) => { throw new Error(`Erro na página: ${e.message}`); });
  for (const r of routes) {
    await page.goto(origin + r.path, { waitUntil: "networkidle0", timeout: 60000 });
    await page.waitForFunction(() => document.querySelector("#root")?.children.length > 0, { timeout: 30000 });
    // mostra os blocos com animação de entrada, para o HTML salvo não ficar invisível
    await page.evaluate(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible")));
    let html = await page.content();
    html = html.replaceAll(origin, SITE_URL);
    const title = await page.title();
    if (!title) throw new Error(`Página sem título: ${r.path}`);
    const out = r.path === "/" ? path.join(DIST, "index.html") : path.join(DIST, r.path, "index.html");
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, html);
    console.log(`pronto ${r.path}  —  ${title}`);
  }

  // página de erro
  await page.goto(origin + "/pagina-que-nao-existe", { waitUntil: "networkidle0", timeout: 60000 });
  await fs.writeFile(path.join(DIST, "404.html"), (await page.content()).replaceAll(origin, SITE_URL));
} finally {
  await browser.close();
  server.close();
}

// --- sitemap -------------------------------------------------------------------
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${SITE_URL}${r.path === "/" ? "/" : r.path}</loc><lastmod>${r.lastmod || today}</lastmod><priority>${r.priority}</priority></url>`)
  .join("\n")}
</urlset>
`;
await fs.writeFile(path.join(DIST, "sitemap.xml"), sitemap);
await fs.writeFile(path.join(DIST, ".nojekyll"), "");
console.log(`sitemap.xml com ${routes.length} endereços (${articles.length} artigos publicados).`);
