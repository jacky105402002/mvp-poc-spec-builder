# AI-Ready MVP/POC Spec Template

Use this template when the user needs a complete product-development handoff document.

## 1. Product Summary

State the product in one or two sentences.

- Product type:
- Primary user:
- Primary value:
- Delivery target: static MVP, MVP, POC, or productized app

## 2. Problem Statement

Describe the pain, current workaround, urgency, and business context.

## 3. Target Users

For each role, capture:

- Role:
- Goal:
- Context of use:
- Frequency:
- Technical comfort:
- Main pain:

## 4. MVP Validation Goal

Define what the MVP must prove.

- Hypothesis:
- User behavior to observe:
- Success signal:
- Failure signal:

## 5. POC Validation Goal

Define what feasibility must be proven.

- Feasibility claim:
- Risk being tested:
- Evidence needed:
- Non-goals:

## 6. Core User Flows

Write task-oriented flows, not only feature names.

```text
User role
-> trigger
-> key decision/action
-> system response
-> completed outcome
```

## 7. Functional Scope

### Must Have

Required for MVP validation.

### Should Have

Helpful if low cost.

### Later

Useful but not needed for current validation.

### Explicitly Out of Scope

Things the current version must not build.

## 8. Screen Inventory

For each screen:

- Purpose:
- Primary user:
- Data shown:
- Primary actions:
- Secondary actions:
- Navigation:
- Empty state:
- Error state:
- Permissions:

## 9. UI Wireframe Intent

Describe intent before aesthetics.

- Layout model:
- Information priority:
- Interaction pattern:
- Component rules:
- Density:
- Responsive behavior:
- Visual tone:
- Accessibility notes:

## 10. Static MVP Generation Brief

Tell an AI implementation agent exactly what to generate.

- Pages/screens:
- Fake data:
- Simulated interactions:
- State handling:
- Navigation:
- Visual style:
- Constraints:

## 11. Data Model Candidates

List candidate entities and relationships.

```text
Entity
- fields
- relationships
- important states
- lifecycle notes
```

## 12. API / Backend Assumptions

Capture likely backend needs without overbuilding.

- Authentication:
- Authorization:
- API resources:
- Events:
- Integrations:
- Background jobs:
- Audit/logging:

## 13. Productization Notes

Capture future concerns:

- Roles and permissions:
- Operations:
- Observability:
- Compliance/privacy:
- Scaling:
- Billing/pricing:
- Admin tooling:
- Migration path:

## 14. Assumptions and Open Questions

Separate what is assumed from what must be clarified.

- Assumptions:
- Open questions:
- Decision risks:
- Suggested next validation step:
