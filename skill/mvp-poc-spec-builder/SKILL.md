---
name: mvp-poc-spec-builder
description: Transform collected requirements, requirement analysis, product goals, and user scenarios into an AI-ready MVP/POC product specification for generating SDD, wireframe UI intent, static MVPs, data models, backend assumptions, and future productization plans. Use when engineers, PMs, founders, or AI agents need to organize early product information before implementation, especially for AI-assisted MVP, POC, or product discovery workflows.
---

# MVP/POC Spec Builder

## Overview

Turn messy early product information into a compact, implementation-ready specification that can be used by both engineers and AI agents. Produce an AI-ready MVP/POC spec first; derive SDD, UI wireframe intent, static MVP instructions, data model candidates, and backend assumptions from that spec.

## Core Workflow

1. Identify the product context from the user's inputs: collected requirements, requirement analysis, product goal, target users, usage scenarios, business constraints, and technical constraints.
2. Separate facts from assumptions. Preserve unknowns as open questions instead of inventing certainty.
3. Convert feature wishes into user flows, screen responsibilities, data needs, and validation goals.
4. Split scope into MVP, POC, later productization, and explicitly out of scope.
5. Produce one concise AI-ready MVP/POC specification using the structure in `references/spec-template.md` when a full document is needed.
6. If the user asks for a downstream artifact, derive it from the spec: SDD, wireframe UI brief, static MVP generation brief, data model, backend/API assumptions, or productization checklist.

## Output Rules

- Prioritize clarity over volume. A strong spec should be short enough to act on but specific enough to prevent arbitrary UI or architecture decisions.
- Write for three readers at the same time: PM/PO, engineer, and AI implementation agent.
- Include "Not included" or "Out of scope" whenever scope could expand.
- Describe UI intent before visual decoration. Explain information priority, layout density, interaction rules, and component choices.
- Treat static MVPs as interaction simulations: define fake data, navigation, empty states, loading states, and error states when relevant.
- Treat POC as validation of feasibility or risk, not as a polished product milestone.
- Flag unclear, conflicting, or missing inputs as assumptions and questions.

## Scope Taxonomy

Use these buckets when organizing product scope:

- **MVP**: The smallest usable version that validates the main user value.
- **POC**: The smallest experiment that proves a business, workflow, technical, integration, or data feasibility claim.
- **Productization**: Reliability, permissions, observability, billing, admin controls, onboarding, scale, compliance, maintainability, and operational workflows.
- **Out of scope**: Items the current version must not implement, even if they sound useful.

## Conversion Heuristics

- If the input is only a feature list, infer the likely user roles and ask/record assumptions.
- If the input is mostly business goals, convert goals into validation hypotheses and measurable signals.
- If the input is a workflow, identify screens, states, actions, data entities, and permissions.
- If the input is too large, cut it into MVP, POC, productization, and later backlog.
- If UI requirements are vague, produce UI intent rather than a finished design.
- If data requirements are vague, propose candidate entities and relationships, then mark them as candidates.
- If implementation requests start too early, produce the spec first and then continue to implementation.

## Required Sections

When creating a full spec, include:

1. Product Summary
2. Problem Statement
3. Target Users
4. MVP Validation Goal
5. POC Validation Goal
6. Core User Flows
7. Functional Scope
8. Screen Inventory
9. UI Wireframe Intent
10. Static MVP Generation Brief
11. Data Model Candidates
12. API / Backend Assumptions
13. Productization Notes
14. Assumptions and Open Questions

For short user requests, provide a lighter version but keep MVP goal, user flow, scope, UI intent, and assumptions.

## Reference

Use `references/spec-template.md` for the full output template and section-level guidance.
