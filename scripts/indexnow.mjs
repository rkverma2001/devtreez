// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver) that the site's pages changed.
// Run after a deploy: node scripts/indexnow.mjs. The key is public by design (served at /<key>.txt).
import { readFile } from "node:fs/promises";

const HOST = "www.devtreez.com";
const KEY = "5f19fcb307184d672a1d3255cf13aa1c";
const xml = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
urlList.push("https://www.devtreez.com/llms.txt", "https://www.devtreez.com/llms-full.txt");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
