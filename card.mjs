#!/usr/bin/env node
// prints this project's overview as a terminal card: node card.mjs
import { readFileSync } from "node:fs";

const readme = readFileSync(new URL("./README.md", import.meta.url), "utf8");
const block = readme.match(/```text\n([\s\S]*?)\n```/);
if (!block) {
  console.error("card: no overview block found in README.md");
  process.exit(1);
}

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, text) => (tty ? `\x1b[${code}m${text}\x1b[0m` : text);
const lines = block[1].split("\n");
const width = Math.max(...lines.map((line) => line.length));
const rule = paint("2", "─".repeat(width + 4));

const style = (line, index) => {
  if (index === 0) return paint("96", line);
  if (line.startsWith(">")) return paint("96", line);
  if (/^[a-z ]+: /.test(line)) {
    const at = line.indexOf(":") + 1;
    return paint("2", line.slice(0, at)) + line.slice(at);
  }
  return line;
};

console.log(rule);
lines.forEach((line, index) => console.log("  " + style(line, index)));
console.log(rule);
console.log(paint("96", "$ ") + paint("5", "_"));
