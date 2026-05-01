import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const skillDir = path.join(repoRoot, "skill", "mvp-poc-spec-builder");
const skillPath = path.join(skillDir, "SKILL.md");
const openAiYamlPath = path.join(skillDir, "agents", "openai.yaml");
const templatePath = path.join(skillDir, "references", "spec-template.md");

const errors = [];

function requireFile(filePath) {
  if (!existsSync(filePath)) {
    errors.push(`Missing file: ${path.relative(repoRoot, filePath)}`);
    return "";
  }

  return readFileSync(filePath, "utf8");
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return null;

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!pair) continue;
    data[pair[1]] = pair[2].replace(/^["']|["']$/g, "").trim();
  }
  return data;
}

const skillMarkdown = requireFile(skillPath);
const openAiYaml = requireFile(openAiYamlPath);
const templateMarkdown = requireFile(templatePath);

if (skillMarkdown) {
  const frontmatter = parseFrontmatter(skillMarkdown);

  if (!frontmatter) {
    errors.push("SKILL.md must start with YAML frontmatter.");
  } else {
    if (frontmatter.name !== "mvp-poc-spec-builder") {
      errors.push('SKILL.md frontmatter name must be "mvp-poc-spec-builder".');
    }

    if (!frontmatter.description || frontmatter.description.length < 80) {
      errors.push("SKILL.md frontmatter description should clearly explain what triggers the skill.");
    }
  }

  const requiredSections = [
    "# MVP/POC Spec Builder",
    "## Core Workflow",
    "## Output Rules",
    "## Scope Taxonomy",
    "## Conversion Heuristics",
    "## Required Sections"
  ];

  for (const section of requiredSections) {
    if (!skillMarkdown.includes(section)) {
      errors.push(`SKILL.md is missing section: ${section}`);
    }
  }
}

if (openAiYaml) {
  for (const field of ["display_name", "short_description", "default_prompt"]) {
    if (!openAiYaml.includes(`${field}:`)) {
      errors.push(`agents/openai.yaml is missing interface.${field}.`);
    }
  }
}

if (templateMarkdown) {
  const templateSections = [
    "## 1. Product Summary",
    "## 4. MVP Validation Goal",
    "## 5. POC Validation Goal",
    "## 9. UI Wireframe Intent",
    "## 10. Static MVP Generation Brief",
    "## 14. Assumptions and Open Questions"
  ];

  for (const section of templateSections) {
    if (!templateMarkdown.includes(section)) {
      errors.push(`references/spec-template.md is missing section: ${section}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Skill validation failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Skill validation passed.");
