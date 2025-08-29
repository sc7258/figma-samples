import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

function parseArgs(argv) {
  const args = { config: 'figma.config.json', out: 'design' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--config' && argv[i + 1]) { args.config = argv[++i]; }
    else if (a === '--out' && argv[i + 1]) { args.out = argv[++i]; }
  }
  return args;
}

const ARGS = parseArgs(process.argv.slice(2));
const CONFIG_PATH = path.resolve(process.cwd(), ARGS.config);
const OUT_DIR = path.resolve(process.cwd(), ARGS.out);

async function readConfig() {
  const raw = await fs.readFile(CONFIG_PATH, 'utf8');
  const cfg = JSON.parse(raw);
  // Allow env override for token
  cfg.token = process.env.FIGMA_TOKEN || cfg.token;
  if (!cfg.token || !cfg.fileKey) {
    throw new Error('figma.config.json must include token and fileKey');
  }
  return cfg;
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function figmaGet(url, token) {
  const res = await fetch(url, { headers: { 'X-Figma-Token': token } });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Figma API error ${res.status}: ${text}`);
  }
  return res.json();
}

async function main() {
  const cfg = await readConfig();
  await ensureDir(OUT_DIR);

  // Fetch file summary
  const fileUrl = `https://api.figma.com/v1/files/${cfg.fileKey}`;
  const file = await figmaGet(fileUrl, cfg.token);
  await fs.writeFile(path.join(OUT_DIR, 'file.json'), JSON.stringify(file, null, 2));

  // Fetch selected nodes if provided
  if (Array.isArray(cfg.nodeIds) && cfg.nodeIds.length) {
    const ids = cfg.nodeIds.map(encodeURIComponent).join(',');
    const nodesUrl = `https://api.figma.com/v1/files/${cfg.fileKey}/nodes?ids=${ids}`;
    const nodes = await figmaGet(nodesUrl, cfg.token);
    await fs.writeFile(path.join(OUT_DIR, 'nodes.json'), JSON.stringify(nodes, null, 2));
  }

  // Optionally export SVGs for selected nodes
  if (cfg.exportSvgs && Array.isArray(cfg.nodeIds) && cfg.nodeIds.length) {
    const ids = cfg.nodeIds.map(encodeURIComponent).join(',');
    const imagesUrl = `https://api.figma.com/v1/images/${cfg.fileKey}?ids=${ids}&format=svg`;
    const images = await figmaGet(imagesUrl, cfg.token);
    const map = images.images || {};
    await ensureDir(path.join(OUT_DIR, 'svgs'));
    for (const [nodeId, url] of Object.entries(map)) {
      if (!url) continue;
      const svgRes = await fetch(url);
      if (!svgRes.ok) continue;
      const svg = await svgRes.text();
      const safe = nodeId.replace(/[^a-z0-9_-]+/gi, '_');
      await fs.writeFile(path.join(OUT_DIR, 'svgs', `${safe}.svg`), svg);
    }
  }

  console.log('Figma data saved to', OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
