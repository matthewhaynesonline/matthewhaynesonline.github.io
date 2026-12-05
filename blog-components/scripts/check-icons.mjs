import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

import ts from "typescript";

const ROOT = new URL("../../", import.meta.url);
const ICON_INCLUDE = "_includes/icon.html";
const CONTROL_ICON = "blog-components/src/lib/ui/ControlIcon.svelte";
const VENDORED_ICONS = "assets/bootstrap-icons-1.13.1/";
const CONTROL_ICON_FILES = {
  previous: "caret-left-fill",
  next: "caret-right-fill",
  sortUp: "caret-up-fill",
  sortDown: "caret-down-fill",
  play: "play-fill",
  pause: "pause-fill",
  skip: "skip-forward-fill",
  replay: "arrow-clockwise",
  reset: "arrow-counterclockwise",
  up: "arrow-up",
  enter: "arrow-return-left",
};

try {
  checkIcons();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}

/** Check both renderers against the vendored path data, in source order. */
function checkIcons() {
  const includeIcons = readIncludeIcons();
  const controlIcons = readControlIcons();

  for (const [file, icons] of [
    [ICON_INCLUDE, includeIcons],
    [CONTROL_ICON, controlIcons],
  ]) {
    for (const [name, paths] of icons) {
      const vendorName = file === CONTROL_ICON ? CONTROL_ICON_FILES[name] : name;
      const vendorFile = VENDORED_ICONS + vendorName + ".svg";
      const vendorPaths = readSvgPaths(readSource(vendorFile), vendorFile);

      if (!isDeepStrictEqual(paths, vendorPaths)) {
        throw new Error(file + " (" + name + "): path data differs from " + vendorFile);
      }
    }
  }

  console.log("Vendored path data matches for " + includeIcons.size +
    " Liquid icons and " + controlIcons.size + " Svelte control icons.");
}

/** Read every literal Liquid case and reject paths outside the named cases. */
function readIncludeIcons() {
  const source = readSource(ICON_INCLUDE);
  const cases = source.matchAll(
    /{%-?\s*when\s+"([a-z0-9-]+)"\s*-?%}([\s\S]*?)(?={%-?\s*(?:when|endcase)\b)/g,
  );
  const icons = new Map();
  let pathCount = 0;

  for (const [, name, markup] of cases) {
    if (icons.has(name)) {
      throw new Error(ICON_INCLUDE + ": duplicate icon " + name);
    }

    const paths = readSvgPaths(markup, ICON_INCLUDE + " (" + name + ")");
    icons.set(name, paths);
    pathCount += paths.length;
  }

  if (pathCount !== readSvgPaths(source, ICON_INCLUDE).length) {
    throw new Error(ICON_INCLUDE + ": every path must belong to a named icon case");
  }

  return icons;
}

/** Read the control path table without executing the component. */
function readControlIcons() {
  const source = readSource(CONTROL_ICON);
  const script = source.match(/<script lang="ts">([\s\S]*?)<\/script>/);
  const markupPaths = [...source.matchAll(/<path\b[^>]*>/g)];

  if (!script || markupPaths.length !== 1 || !/\sd=\{path\}/.test(markupPaths[0][0])) {
    throw new Error(CONTROL_ICON + ": expected a TypeScript path table and one path binding");
  }

  const ast = ts.createSourceFile(CONTROL_ICON + ".ts", script[1], ts.ScriptTarget.Latest, true);
  const declarations = ast.statements.filter(ts.isVariableStatement)
    .flatMap(({ declarationList }) => [...declarationList.declarations]);
  const table = declarations.find(({ name }) => name.getText(ast) === "paths")?.initializer;

  if (!table || !ts.isAsExpression(table) || !ts.isObjectLiteralExpression(table.expression)) {
    throw new Error(CONTROL_ICON + ": expected a literal paths table");
  }

  const icons = new Map();
  for (const property of table.expression.properties) {
    const name = property.name?.getText(ast);
    if (!name || !Object.hasOwn(CONTROL_ICON_FILES, name) || icons.has(name) ||
        !ts.isPropertyAssignment(property) || !ts.isArrayLiteralExpression(property.initializer)) {
      throw new Error(CONTROL_ICON + ": expected a unique, mapped path array for " + name);
    }

    const paths = [];
    for (const path of property.initializer.elements) {
      if (!ts.isStringLiteral(path)) {
        throw new Error(CONTROL_ICON + " (" + name + "): expected literal SVG path data");
      }

      paths.push(path.getText(ast).slice(1, -1));
    }

    icons.set(name, paths);
  }

  for (const name of Object.keys(CONTROL_ICON_FILES)) {
    if (!icons.has(name)) {
      throw new Error(CONTROL_ICON + ": missing mapped icon " + name);
    }
  }

  return icons;
}

/** Extract path data without normalizing its whitespace or SVG commands. */
function readSvgPaths(markup, source) {
  const paths = [];
  for (const [tag] of markup.matchAll(/<path\b[^>]*>/g)) {
    const data = tag.match(/\sd=(["'])(.+?)\1/s);
    if (!data) {
      throw new Error(source + ": expected a literal d attribute on each path");
    }

    paths.push(data[2]);
  }

  if (paths.length === 0) {
    throw new Error(source + ": expected at least one SVG path");
  }

  return paths;
}

/** Resolve input paths relative to the repo regardless of the caller's directory. */
function readSource(file) {
  return readFileSync(new URL(file, ROOT), "utf8");
}
