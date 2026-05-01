# MVP/POC Spec Builder

`mvp-poc-spec-builder` is a Codex skill for turning early product discovery into an AI-ready product specification.

It helps engineers, PMs, founders, and AI agents convert collected requirements, requirement analysis, product goals, and user scenarios into a compact specification that can drive:

- SDD generation
- UI wireframe intent
- static MVP generation
- initial data model design
- backend/API assumptions
- POC validation planning
- future productization planning

## Repository Structure

```text
mvp-poc-spec-builder/
  skill/
    mvp-poc-spec-builder/
      SKILL.md
      agents/openai.yaml
      references/spec-template.md
  DEMO/
    sample-requirements.md
    sample-output.md
  README.md
  .gitignore
```

## Quick Demo

Use the sample requirement file in `DEMO/sample-requirements.md` as input to the skill. The expected style of output is shown in `DEMO/sample-output.md`.

If you use Node.js/npm, run:

```bash
npm run demo
```

The skill is designed for this moment in the product workflow:

```text
requirement collection
-> requirement analysis
-> product goals and user scenarios
-> AI-ready MVP/POC specification
-> SDD
-> wireframe UI intent
-> static MVP
-> data model and backend planning
```

## Skill Install Shape

The installable skill folder is:

```text
skill/mvp-poc-spec-builder
```

Copy that folder into your Codex skills directory, or publish the repository and reference the skill path from your own workflow.

## Node.js Tooling

This repository includes a small dependency-free Node.js validator. It checks the skill folder shape, required files, frontmatter fields, and core template sections.

```bash
npm run validate
```

No Python environment is required for this repository's local checks.

## Demo Outputs

The `DEMO/` folder stores example inputs, generated specs, and future SDD artifacts that demonstrate how the skill performs on real product-discovery material.
