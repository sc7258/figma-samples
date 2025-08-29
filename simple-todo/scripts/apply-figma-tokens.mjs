// Generate CSS variables from design/figma-file.json
// Usage: npm run figma:apply
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve } from "path";

const root = resolve(".");
const figmaFilePath = resolve(root, "design/figma-file.json");
const outCssPath = resolve(root, "src/app/figma-vars.css");

function findNodeByName(node, name) {
  if (!node) return null;
  if (node.name === name) return node;
  const children = node.children || [];
  for (const ch of children) {
    const found = findNodeByName(ch, name);
    if (found) return found;
  }
  return null;
}

function getBox(node) {
  return node?.absoluteBoundingBox || node?.absoluteRenderBounds || null;
}

function px(n, fallback) {
  if (typeof n === "number" && !Number.isNaN(n)) return `${Math.round(n)}px`;
  return fallback;
}

function main() {
  let json;
  try {
    json = JSON.parse(readFileSync(figmaFilePath, "utf-8"));
  } catch {
    console.error("Missing design/figma-file.json. Run `npm run figma:file` first.");
    process.exit(1);
  }

  const doc = json.document || json;

  // Defaults aligned to current UI
  const defaults = {
    containerWidth: "750px",
    searchWidth: "595px",
    textfieldHeight: "38px",
    dropdownMinw: "85px",
    dropdownHeight: "38px",
    themeButton: "38px",
    listWidth: "520px",
    checkbox: "26px",
    titleSize: "26px",
    titleLeading: "39px",
    itemFontSize: "20px",
  };

  const container = findNodeByName(doc, "CONTAINER");
  const containerBox = getBox(container);
  const search = findNodeByName(doc, "Search");
  const searchBox = getBox(search);
  const select = findNodeByName(doc, "Select");
  const selectBox = getBox(select);
  const themeBtn = findNodeByName(doc, "Rectangle 11");
  const themeBox = getBox(themeBtn);
  const list = findNodeByName(doc, "LIST");
  const listBox = getBox(list);
  const checkbox = findNodeByName(doc, "Rectangle 17");
  const checkboxBox = getBox(checkbox);
  const title = findNodeByName(doc, "TODO LIST");
  const titleStyle = title?.style || {};
  const note = findNodeByName(doc, "Note #1");
  const noteStyle = note?.style || {};

  const vars = {
    "--container-width": px(containerBox?.width, defaults.containerWidth),
    "--search-width": px(searchBox?.width, defaults.searchWidth),
    "--textfield-height": px(searchBox?.height, defaults.textfieldHeight),
    "--dropdown-minw": px(selectBox?.width, defaults.dropdownMinw),
    "--dropdown-height": px(selectBox?.height, defaults.dropdownHeight),
    "--theme-button-size": px(themeBox?.width || themeBox?.height, defaults.themeButton),
    "--list-width": px(listBox?.width, defaults.listWidth),
    "--checkbox-size": px(checkboxBox?.width || checkboxBox?.height, defaults.checkbox),
    "--title-size": px(titleStyle?.fontSize, defaults.titleSize),
    "--title-leading": px(titleStyle?.lineHeightPx, defaults.titleLeading),
    "--item-font-size": px(noteStyle?.fontSize, defaults.itemFontSize),
  };

  const css = `:root{\n${Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n")}\n}\n`;

  const outDir = resolve(root, "src/app");
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  writeFileSync(outCssPath, css);
  console.log("Wrote", outCssPath);
}

main();

