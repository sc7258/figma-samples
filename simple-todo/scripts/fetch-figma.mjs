// Minimal Figma fetcher using Node 18+ (native fetch)
// Usage:
//   node scripts/fetch-figma.mjs --file --styles --variables --nodes --images
// Config priority: figma.config.json > env(FIGMA_TOKEN, FIGMA_FILE_KEY)

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve } from "path";

const args = new Set(process.argv.slice(2));
const root = resolve(".");
const outDir = resolve(root, "design");
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

function loadConfig() {
  const cfgPath = resolve(root, "figma.config.json");
  if (existsSync(cfgPath)) {
    const raw = readFileSync(cfgPath, "utf-8");
    return JSON.parse(raw);
  }
  return {
    token: process.env.FIGMA_TOKEN,
    fileKey: process.env.FIGMA_FILE_KEY,
    nodeIds: process.env.FIGMA_NODE_IDS?.split(",").map((s) => s.trim()),
    exportSvgs: false,
  };
}

const cfg = loadConfig();
if (!cfg?.token || !cfg?.fileKey) {
  console.error(
    "Missing Figma config. Provide figma.config.json or set FIGMA_TOKEN and FIGMA_FILE_KEY."
  );
  process.exit(1);
}

const headers = { "X-Figma-Token": cfg.token };

async function saveJSON(name, data) {
  const file = resolve(outDir, name);
  writeFileSync(file, JSON.stringify(data, null, 2));
  console.log("Saved", file);
}

async function getJSON(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} - ${url}`);
  return res.json();
}

async function fetchFile() {
  const url = `https://api.figma.com/v1/files/${cfg.fileKey}`;
  const json = await getJSON(url);
  await saveJSON("figma-file.json", json);
}

async function fetchStyles() {
  const url = `https://api.figma.com/v1/files/${cfg.fileKey}/styles`;
  const json = await getJSON(url);
  await saveJSON("styles.json", json);
}

async function fetchVariables() {
  const url = `https://api.figma.com/v1/files/${cfg.fileKey}/variables/local`;
  const json = await getJSON(url);
  await saveJSON("variables.json", json);
}

async function fetchNodes() {
  const ids = (cfg.nodeIds && cfg.nodeIds.length ? cfg.nodeIds : ["1:2"]).join(",");
  const url = `https://api.figma.com/v1/nodes/${cfg.fileKey}?ids=${encodeURIComponent(ids)}`;
  const json = await getJSON(url);
  await saveJSON("nodes.json", json);
}

async function fetchImages() {
  const ids = (cfg.nodeIds && cfg.nodeIds.length ? cfg.nodeIds : ["1:2"]).join(",");
  const format = cfg.exportSvgs ? "svg" : "png";
  const url = `https://api.figma.com/v1/images/${cfg.fileKey}?ids=${encodeURIComponent(ids)}&format=${format}`;
  const json = await getJSON(url);
  await saveJSON("images.json", json);
  if (json.images) {
    const entries = Object.entries(json.images);
    for (const [id, imageUrl] of entries) {
      if (!imageUrl) continue;
      const res = await fetch(imageUrl);
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      const ext = cfg.exportSvgs ? "svg" : "png";
      const file = resolve(outDir, `image-${id.replace(":", "-")}.${ext}`);
      writeFileSync(file, buf);
      console.log("Saved", file);
    }
  }
}

const tasks = [];
if (args.size === 0 || args.has("--file")) tasks.push(fetchFile);
if (args.size === 0 || args.has("--styles")) tasks.push(fetchStyles);
if (args.size === 0 || args.has("--variables")) tasks.push(fetchVariables);
if (args.size === 0 || args.has("--nodes")) tasks.push(fetchNodes);
if (args.has("--images")) tasks.push(fetchImages);

for (const fn of tasks) {
  try {
    // eslint-disable-next-line no-await-in-loop
    await fn();
  } catch (e) {
    console.error("Failed:", fn.name, e.message || e);
  }
}

