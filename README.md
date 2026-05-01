# MVP/POC Spec Builder

`mvp-poc-spec-builder` is a Codex skill for turning early product discovery into an AI-ready product specification.

中文說明：這是一個給 Codex 使用的 skill，目標是把早期收集到的產品想法、需求訪談、功能清單、使用者情境和商業限制，整理成一份可以交給 AI 或工程團隊繼續開發的 MVP/POC 規格文件。

It helps engineers, PMs, founders, and AI agents convert collected requirements, requirement analysis, product goals, and user scenarios into a compact specification that can drive:

- SDD generation
- UI wireframe intent
- static MVP generation
- initial data model design
- backend/API assumptions
- POC validation planning
- future productization planning

換句話說，這個 skill 不是直接產生完整產品，而是先把「要做什麼、為誰做、先驗證什麼、哪些不要做」整理清楚，降低後續產生 SDD、wireframe、靜態 MVP 或 backend 設計時的模糊空間。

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

資料夾說明：

- `skill/mvp-poc-spec-builder/`: 可安裝到 Codex 的 skill 本體。
- `skill/mvp-poc-spec-builder/SKILL.md`: skill 的主要工作流程、輸出規則與觸發描述。
- `skill/mvp-poc-spec-builder/references/spec-template.md`: 完整 MVP/POC spec 的輸出模板。
- `DEMO/`: 公開展示用的範例區，未來產出的 SDD 或實際案例也會放在這裡。
- `scripts/`: 本 repo 的簡單驗證與 demo 腳本。

## Quick Demo

Use the sample requirement file in `DEMO/sample-requirements.md` as input to the skill. The expected style of output is shown in `DEMO/sample-output.md`.

中文說明：可以先看 `DEMO/sample-requirements.md` 了解輸入資料的樣子，再看 `DEMO/sample-output.md` 了解這個 skill 預期整理出的 MVP/POC spec 風格。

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

這個流程適合用在「已經有一些需求，但還不適合直接開工寫程式」的階段。它會先把需求轉成比較穩定的產品規格，再讓後續 AI agent 或工程師根據規格繼續產生 SDD、UI 或實作。

## Skill Install Shape

The installable skill folder is:

```text
skill/mvp-poc-spec-builder
```

Copy that folder into your Codex skills directory, or publish the repository and reference the skill path from your own workflow.

中文說明：如果要安裝這個 skill，只需要使用 `skill/mvp-poc-spec-builder` 這個資料夾。外層的 README、DEMO 和 scripts 是為了說明、展示與驗證，不是 skill 執行時的必要內容。

## Node.js Tooling

This repository includes a small dependency-free Node.js validator. It checks the skill folder shape, required files, frontmatter fields, and core template sections.

```bash
npm run validate
```

No Python environment is required for this repository's local checks.

中文說明：這個驗證腳本只檢查 skill 的基本結構與必要章節是否存在，不會呼叫 AI，也不會產生新的 spec。

## Demo Outputs

The `DEMO/` folder stores example inputs, generated specs, and future SDD artifacts that demonstrate how the skill performs on real product-discovery material.

中文說明：`DEMO/` 是這個 repo 對外展示實際效果的地方。之後如果用這個 skill 產出 SDD、靜態 MVP 規格或其他案例文件，可以放在這裡，讓使用者快速理解它能處理什麼樣的需求、會產出什麼樣的結果。
