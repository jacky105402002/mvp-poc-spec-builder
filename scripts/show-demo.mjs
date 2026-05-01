import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const requirementsPath = path.join(repoRoot, "DEMO", "sample-requirements.md");
const outputPath = path.join(repoRoot, "DEMO", "sample-output.md");

const requirements = readFileSync(requirementsPath, "utf8");
const output = readFileSync(outputPath, "utf8");

console.log("# Demo Input\n");
console.log(requirements);
console.log("\n---\n");
console.log("# Demo Output\n");
console.log(output);
