// Writes a static HTML file per route (with its own <head> tags) plus sitemap.xml
// and robots.txt, so crawlers and link previews see real content.
// Runs after `vite build` and `vite build --ssr` (see the "build" script).
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render, routes, privateRoutes = [], getPageMeta, getHeadTags, SITE_URL, buildLlmsTxt } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);

const template = await readFile(join(dist, "index.html"), "utf8");

const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function headFor(meta) {
  const tags = getHeadTags(meta).map(({ tag, attrs }) => {
    const a = Object.entries(attrs).map(([k, v]) => `${k}="${escape(v)}"`).join(" ");
    return `<${tag} ${a} />`;
  });
  const ld = meta.jsonLd
    ? `<script type="application/ld+json" id="ld-json">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>`
    : "";
  return [`<title>${escape(meta.title)}</title>`, ...tags, ld].join("\n    ");
}

function page(meta, appHtml) {
  const html = template
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, headFor(meta))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (html === template) throw new Error("Template markers not found in dist/index.html");
  return html;
}

// "/" -> index.html, "/pricing" -> pricing.html, "/projects/x" -> projects/x.html (served via cleanUrls)
const fileFor = (route) => join(dist, route === "/" ? "index.html" : `${route.slice(1)}.html`);

// Private routes (e.g. /careers) are pre-rendered too, but left out of the sitemap below.
for (const route of [...routes, ...privateRoutes]) {
  const file = fileFor(route);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(getPageMeta(route), await render(route)));
  console.log(`  prerendered ${route}`);
}

// Real 404 page (Firebase serves dist/404.html with a 404 status).
await writeFile(join(dist, "404.html"), page(getPageMeta("/404"), await render("/404")));
console.log("  prerendered 404.html");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    const priority = r === "/" ? "1.0" : r.split("/").length > 2 ? "0.7" : "0.8";
    // lastmod is the page's real content date from seo/meta.js, not the build date.
    const { updated } = getPageMeta(r);
    return `  <url><loc>${SITE_URL}${r}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ""}<priority>${priority}</priority></url>`;
  })
  .join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), sitemap);
// Search engines and AI answer engines (ChatGPT, Claude, Perplexity, Gemini, Copilot) are all welcome.
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot", "meta-externalagent", "Amazonbot", "DuckAssistBot", "YouBot"];
const robots = [
  "User-agent: *",
  "Allow: /",
  "Disallow: /admin",
  "",
  ...aiBots.flatMap((b) => [`User-agent: ${b}`, "Allow: /", "Disallow: /admin", ""]),
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  "",
].join("\n");
await writeFile(join(dist, "robots.txt"), robots);
await writeFile(join(dist, "llms.txt"), buildLlmsTxt());
await writeFile(join(dist, "llms-full.txt"), buildLlmsTxt({ full: true }));
console.log(`  wrote sitemap.xml (${routes.length} URLs), robots.txt, llms.txt and llms-full.txt`);

await rm(ssrDir, { recursive: true, force: true });
