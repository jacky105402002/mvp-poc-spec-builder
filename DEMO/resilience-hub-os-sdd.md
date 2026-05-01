# Resilience Hub OS SDD

> Generated with the `mvp-poc-spec-builder` skill from an early product idea.

## 中文註釋：這份 DEMO 的用途

這份文件是 `mvp-poc-spec-builder` skill 的實際輸出範例，示範如何把一段早期產品構想轉換成可供 PM、工程師、設計師與 AI agent 接續使用的 SDD。

原始 idea 的重點是「韌性社區 × 公有場域 × 防災運維」。這不是一般民眾使用的防災 App，而是給鄉鎮、市公所、學校、社區活動中心、館舍、公共設施管理者使用的韌性場域作業系統。

閱讀方式：

- 如果你是產品負責人，請先看第 1 到 7 節，理解產品定位、目標使用者、MVP/POC 驗證目標與功能範圍。
- 如果你是工程師或 AI coding agent，請看第 8 到 16 節，理解系統架構、模組、資料模型、API、權限與非功能需求。
- 如果你想產生靜態 MVP，請直接看第 12、13、17 節，這些內容可以作為 UI 生成或前端 prototype 的輸入。
- 如果你要做商務驗證或場域訪談，請看第 18、19 節，裡面列出產品化方向、假設、風險與下一步驗證建議。

注意：這份文件是 DEMO/SDD 範例，不代表已完成政策、採購、資安或法規驗證。若要用於真實專案提案，仍需要補上客戶訪談、資料來源、導入場域條件與法規/資安要求。

## 1. Product Summary

中文註釋：本節用來快速定義產品是什麼、服務誰、主要價值在哪裡，以及第一階段要交付 MVP、POC 還是正式產品。

Resilience Hub OS is a lightweight operations system for resilience-focused public venues, including township offices, city offices, schools, community centers, libraries, museums, and other civic facilities. It connects routine facility operations, disaster-readiness records, emergency response status, and grant/reporting evidence into one practical workspace.

- Product type: B2G / B2B2G public venue operations SaaS
- Primary users: venue managers, disaster-prevention coordinators, facility operators, local consultants, maintenance vendors
- Primary value: keep resilience data alive during normal days so it is usable during emergencies and reportable after funded projects
- Delivery target: MVP first, then POC with selected venues and equipment/vendor partners

## 2. Problem Statement

中文註釋：本節把「為什麼需要這個產品」說清楚。重點不是做一個炫技的防災平台，而是處理公有場域最常見的痛點：資料分散、平時沒維護、災時找不到、結案時難以回報。

Public and community venues often manage resilience-related information through scattered Excel files, paper drill records, equipment lists, vendor contact sheets, disconnected sensor systems, and one-off project reports. These records may exist, but they are not operationally connected.

During normal days, this causes weak maintenance follow-up, outdated inventories, and unclear responsibilities. During disasters, the same gaps become critical: backup power status, essential equipment readiness, supplies, volunteer contacts, site abnormalities, and vendor escalation paths are hard to confirm quickly. After public projects or grant programs end, teams still need to prepare outcomes, evidence, and performance reports.

The product should not position itself as a high-end disaster-tech platform. Its sharper wedge is: help venue managers maintain resilience data continuously, use it during incidents, and export it for project reporting.

## 3. Target Users

中文註釋：本節把使用者分成不同角色，避免把「政府/學校/社區」混成單一客戶。實際導入時，每個角色的使用頻率、痛點與權限都不同。

Venue manager:
- Goal: know whether the venue is ready for daily operation, emergency activation, and reporting
- Context: township office, school, community center, library, museum, activity center
- Frequency: weekly for routine checks, daily during events or incidents
- Technical comfort: medium to low
- Main pain: information is scattered across paper, Excel, and vendor systems

Disaster-prevention or general-affairs coordinator:
- Goal: manage drills, supplies, contact lists, inspection records, and response tasks
- Context: cross-functional public-sector operations
- Frequency: monthly for preparedness, intensive during drills or typhoon/earthquake periods
- Technical comfort: medium
- Main pain: hard to prove readiness or produce consistent reports

Maintenance vendor or equipment partner:
- Goal: update generator, UPS, microgrid, weak-current, sensor, or facility maintenance status
- Context: vendor-assisted venue operations
- Frequency: after inspection, repair, drill, or alert
- Technical comfort: medium
- Main pain: evidence and follow-up records are not centralized

Local consultant or project operator:
- Goal: help multiple venues deliver resilience project outcomes
- Context: government-funded plans, pilot projects, public-private collaboration
- Frequency: project-based
- Technical comfort: high
- Main pain: each venue has different formats, making reporting slow

## 4. MVP Validation Goal

中文註釋：MVP 要驗證的是「場域管理者是否願意用一套工具持續維護韌性資料」。不是先驗證所有 IoT、通知、政府介接，而是先證明資料整理與日常作業本身有價值。

Hypothesis: Venue managers and coordinators will find value in one shared dashboard that connects critical equipment, supplies, inspections, drills, contacts, alerts, and reporting evidence.

User behavior to observe:
- users create or review venue readiness records without returning to separate Excel files
- users identify missing inspections, low supplies, unresolved alerts, and report gaps
- users understand how normal-day maintenance data supports disaster-day response

Success signal:
- one pilot venue can complete a readiness review using only the MVP data
- users can generate a draft project/outcome report from existing records
- stakeholders can identify what needs action before a disaster event

Failure signal:
- users still prefer their existing spreadsheet as the source of truth
- data entry feels heavier than the reporting or response benefit
- the product becomes too broad and loses the venue-operations wedge

## 5. POC Validation Goal

中文註釋：POC 要驗證的是可行性，尤其是實際場域資料、設備商更新流程、成果報告輸出是否能被串成一個可運作的閉環。

Feasibility claim: Resilience venue operations can be represented as structured records across assets, supplies, inspections, drills, contacts, alerts, tasks, and report evidence.

Risk being tested:
- whether venues can maintain this data with acceptable effort
- whether equipment/vendors can contribute useful updates
- whether report exports are valuable enough to drive adoption

Evidence needed:
- real or realistic data from 1 to 3 venues
- at least one equipment or maintenance vendor workflow
- at least one generated report package accepted by stakeholders as useful

Non-goals:
- real-time emergency command center
- national disaster information integration
- predictive hazard modeling
- full IoT platform
- public-facing citizen disaster app

## 6. Core User Flows

中文註釋：本節把功能清單轉成任務流程。這樣設計師、工程師或 AI agent 才知道畫面與資料應該支援什麼行為，而不是只看到一串功能名稱。

```text
Venue manager
-> opens site readiness dashboard
-> reviews backup power, supplies, unresolved alerts, and overdue inspections
-> assigns follow-up tasks
-> confirms whether the venue is ready for the next drill or incident period
```

```text
Coordinator
-> records a drill
-> attaches participants, scenario, findings, photos, and improvement actions
-> links findings to equipment or supplies
-> marks items as evidence for project reporting
```

```text
Maintenance vendor
-> receives an assigned equipment issue
-> updates inspection or repair status
-> uploads maintenance notes and evidence
-> closes the issue or requests venue confirmation
```

```text
Project operator
-> selects venue and reporting period
-> reviews eligible evidence
-> generates a draft outcome report
-> exports a package for grant or project submission
```

## 7. Functional Scope

中文註釋：本節用 Must Have / Should Have / Later / Out of Scope 控制範圍。這對 MVP 很重要，因為防災題目很容易膨脹成大型指揮中心或 IoT 平台。

### Must Have

- venue dashboard with readiness score and key risk indicators
- critical asset registry for backup power, generators, UPS, microgrid-related equipment, network devices, water, lighting, and other essential equipment
- supply inventory for disaster materials and replenishment tracking
- inspection records and abnormality follow-up tasks
- drill records with photos, participants, findings, and improvement actions
- volunteer, vendor, and partner contact directory
- alert/event log for sensors or manually entered equipment warnings
- report evidence tagging and basic report export
- role-aware access for internal staff and external vendors

### Should Have

- recurring inspection schedules
- readiness checklist templates by venue type
- simple QR code access for field inspection forms
- CSV import/export for existing Excel data
- equipment maintenance history timeline
- offline-friendly draft entry for field work

### Later

- direct sensor integrations
- LINE or SMS notification
- multi-venue portfolio dashboard
- procurement and replenishment workflow
- map-based emergency status view
- integration with government reporting systems
- advanced analytics and benchmarking

### Explicitly Out of Scope

- citizen-facing disaster alerts
- emergency shelter occupancy management in the first MVP
- AI hazard prediction
- full ERP procurement
- real-time SCADA or power-management control
- payment, billing, or subsidy disbursement

## 8. System Overview

中文註釋：本節描述系統型態與架構方向。這份 DEMO 建議先做可手動維護的 web app，再逐步加入設備、感測器、通知與報告匯出整合。

The MVP should be a web application with a responsive desktop-first interface. Most users will operate it from office desktops or laptops, while inspection and evidence upload flows should work on tablets and phones.

Recommended architecture for MVP:

```text
Frontend web app
-> Backend API
-> Relational database
-> Object storage for photos/files
-> Report generation service
```

Recommended architecture for POC with integrations:

```text
Frontend web app
-> Backend API
-> Relational database
-> Object storage
-> Integration adapter layer
-> Sensor/equipment/vendor data sources
-> Notification service
-> Report export service
```

Design principle: the system should work manually first. Integrations should enrich records, not be required for the product to be useful.

## 9. Major Modules

中文註釋：本節把產品拆成主要模組。每個模組都對應到一組資料、畫面與操作流程，可作為後續工程切分或 AI 產生 prototype 的依據。

### 9.1 Venue Dashboard

Purpose:
- provide a daily/weekly command view of resilience readiness

Key capabilities:
- readiness summary
- overdue inspection count
- unresolved abnormality count
- low-stock supply count
- critical asset status
- recent alerts
- upcoming drills and reporting deadlines

Primary data:
- venue
- asset
- supply item
- inspection
- alert
- task
- drill
- report package

### 9.2 Asset Registry

Purpose:
- maintain a structured inventory of resilience-critical equipment

Asset categories:
- generator
- UPS
- battery or energy storage
- microgrid component
- network and communication device
- emergency lighting
- water and sanitation equipment
- HVAC or shelter-critical equipment
- sensor or monitoring device
- other venue-defined critical equipment

Key capabilities:
- asset profile
- location
- responsible owner
- vendor or maintainer
- maintenance cycle
- inspection history
- latest status
- linked abnormality or alert records

### 9.3 Supply Inventory

Purpose:
- track disaster-prevention materials and replenishment needs

Key capabilities:
- item catalog
- current quantity
- minimum threshold
- expiration date
- storage location
- replenishment task
- usage or adjustment history

### 9.4 Drill Records

Purpose:
- convert paper-based drill records into reusable operational and reporting evidence

Key capabilities:
- drill scenario
- date and location
- participants
- partner organizations
- findings
- improvement tasks
- attachments
- report evidence tagging

### 9.5 Contacts and Partners

Purpose:
- centralize emergency and operational contacts

Contact types:
- internal staff
- volunteers
- maintenance vendors
- weak-current vendors
- energy equipment vendors
- local consultants
- emergency liaison offices
- partner organizations

Key capabilities:
- role and responsibility
- phone and email
- emergency priority
- service area
- related venue/assets
- activation notes

### 9.6 Inspection and Abnormality Management

Purpose:
- make routine inspections actionable instead of archival

Key capabilities:
- checklist templates
- inspection records
- abnormality capture
- photo attachment
- severity
- responsible assignee
- due date
- status workflow
- closure evidence

### 9.7 Alert and Event Log

Purpose:
- consolidate manual and sensor-originated warnings into one operations log

Alert sources:
- manual entry
- vendor report
- sensor feed
- equipment gateway
- imported CSV

Alert lifecycle:
- new
- acknowledged
- assigned
- in progress
- resolved
- dismissed

### 9.8 Report Evidence and Export

Purpose:
- turn normal operations and project activity into reusable reporting material

Key capabilities:
- tag records as report evidence
- group evidence by project, venue, period, and funding plan
- generate draft outcome report
- export Markdown, DOCX, PDF, or CSV package in later versions
- show missing evidence checklist

## 10. Data Model Candidates

中文註釋：本節是候選資料模型，不是最後資料庫 schema。它的用途是先讓產品、工程與 AI agent 對核心資料物件有共同語言。

```text
Organization
- id
- name
- type
- contactInfo
- createdAt
- updatedAt
Relationships:
- has many Venues
- has many Users
```

```text
Venue
- id
- organizationId
- name
- venueType
- address
- district
- managerUserId
- emergencyCapacity
- notes
- createdAt
- updatedAt
Relationships:
- belongs to Organization
- has many Assets, Supplies, Inspections, Drills, Contacts, Alerts, Tasks, ReportPackages
```

```text
User
- id
- organizationId
- name
- email
- phone
- role
- status
- createdAt
- updatedAt
Relationships:
- belongs to Organization
- may be assigned to Tasks, Inspections, Drills
```

```text
Asset
- id
- venueId
- name
- category
- serialNumber
- location
- criticality
- status
- vendorContactId
- maintenanceCycle
- lastInspectionAt
- nextInspectionDueAt
- notes
Relationships:
- belongs to Venue
- has many InspectionRecords, Alerts, Tasks, Attachments
```

```text
SupplyItem
- id
- venueId
- name
- category
- unit
- currentQuantity
- minimumQuantity
- expirationDate
- storageLocation
- status
- notes
Relationships:
- belongs to Venue
- has many InventoryAdjustments, Tasks, Attachments
```

```text
InspectionRecord
- id
- venueId
- assetId
- checklistTemplateId
- inspectedByUserId
- inspectedAt
- result
- findings
- status
- createdAt
Relationships:
- belongs to Venue
- may belong to Asset
- may create Tasks and ReportEvidence
```

```text
DrillRecord
- id
- venueId
- title
- scenario
- heldAt
- participantsSummary
- partnerOrganizations
- findings
- improvementSummary
- status
Relationships:
- belongs to Venue
- has many Tasks, Attachments, ReportEvidence
```

```text
Contact
- id
- organizationId
- venueId
- name
- contactType
- organizationName
- phone
- email
- emergencyPriority
- responsibilities
- notes
Relationships:
- belongs to Organization
- optionally belongs to Venue
- may be linked to Assets or Tasks
```

```text
AlertEvent
- id
- venueId
- assetId
- sourceType
- sourceName
- severity
- title
- description
- occurredAt
- status
- acknowledgedByUserId
- resolvedAt
Relationships:
- belongs to Venue
- may belong to Asset
- may create Tasks and ReportEvidence
```

```text
Task
- id
- venueId
- relatedType
- relatedId
- title
- description
- severity
- assigneeUserId
- vendorContactId
- dueDate
- status
- completedAt
Relationships:
- belongs to Venue
- may relate to Asset, SupplyItem, InspectionRecord, DrillRecord, AlertEvent
```

```text
ReportPackage
- id
- venueId
- projectName
- reportingPeriodStart
- reportingPeriodEnd
- status
- generatedAt
- generatedByUserId
Relationships:
- belongs to Venue
- has many ReportEvidence
```

```text
ReportEvidence
- id
- reportPackageId
- sourceType
- sourceId
- title
- evidenceDate
- tags
- notes
Relationships:
- belongs to ReportPackage
- points to DrillRecord, InspectionRecord, Task, AlertEvent, SupplyItem, Asset, or Attachment
```

```text
Attachment
- id
- organizationId
- venueId
- sourceType
- sourceId
- fileName
- fileType
- storageUrl
- uploadedByUserId
- uploadedAt
Relationships:
- belongs to source record
```

## 11. API Design Draft

中文註釋：本節列出第一版 API 草案，用來協助工程師理解資源邊界。實作時仍需要補上 request/response schema、錯誤碼、權限規則與 pagination/filtering。

Authentication:
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

Venues:
- `GET /venues`
- `POST /venues`
- `GET /venues/{venueId}`
- `PATCH /venues/{venueId}`
- `GET /venues/{venueId}/dashboard`

Assets:
- `GET /venues/{venueId}/assets`
- `POST /venues/{venueId}/assets`
- `GET /assets/{assetId}`
- `PATCH /assets/{assetId}`
- `GET /assets/{assetId}/timeline`

Supplies:
- `GET /venues/{venueId}/supplies`
- `POST /venues/{venueId}/supplies`
- `PATCH /supplies/{supplyItemId}`
- `POST /supplies/{supplyItemId}/adjustments`

Inspections:
- `GET /venues/{venueId}/inspections`
- `POST /venues/{venueId}/inspections`
- `GET /inspections/{inspectionId}`
- `PATCH /inspections/{inspectionId}`

Drills:
- `GET /venues/{venueId}/drills`
- `POST /venues/{venueId}/drills`
- `GET /drills/{drillId}`
- `PATCH /drills/{drillId}`

Contacts:
- `GET /venues/{venueId}/contacts`
- `POST /venues/{venueId}/contacts`
- `PATCH /contacts/{contactId}`

Alerts:
- `GET /venues/{venueId}/alerts`
- `POST /venues/{venueId}/alerts`
- `PATCH /alerts/{alertId}`
- `POST /alerts/{alertId}/acknowledge`
- `POST /alerts/{alertId}/resolve`

Tasks:
- `GET /venues/{venueId}/tasks`
- `POST /venues/{venueId}/tasks`
- `PATCH /tasks/{taskId}`
- `POST /tasks/{taskId}/complete`

Reports:
- `GET /venues/{venueId}/reports`
- `POST /venues/{venueId}/reports`
- `GET /reports/{reportPackageId}`
- `POST /reports/{reportPackageId}/evidence`
- `POST /reports/{reportPackageId}/generate`
- `GET /reports/{reportPackageId}/export`

Attachments:
- `POST /attachments/presign`
- `POST /attachments`
- `GET /attachments/{attachmentId}`

## 12. Screen Inventory

中文註釋：本節是畫面清單，可以直接交給 UI/UX 或 AI 前端生成工具。重點是每個畫面要說清楚目的、資料、主要動作與狀態，而不是先討論視覺裝飾。

Dashboard:
- Purpose: summarize venue readiness and urgent action items
- Data shown: readiness score, overdue inspections, low supplies, unresolved alerts, critical asset status, upcoming drills, report deadlines
- Primary actions: create task, review alert, open report package, start inspection
- Empty state: prompt user to create first venue assets and supplies
- Error state: show data load failure and retry

Assets:
- Purpose: manage critical equipment台帳
- Data shown: category, location, status, criticality, next inspection, vendor
- Primary actions: add asset, update status, create inspection, link alert
- Secondary actions: import CSV, export asset list

Supplies:
- Purpose: manage disaster material inventory
- Data shown: item, quantity, threshold, expiration, storage location
- Primary actions: adjust quantity, create replenishment task, mark expired

Inspections:
- Purpose: run and review routine checks
- Data shown: checklist, result, findings, photos, assignee, due date
- Primary actions: start inspection, create abnormality task, close finding

Drills:
- Purpose: keep drill records reusable
- Data shown: scenario, participants, findings, attachments, improvement actions
- Primary actions: create drill record, add evidence, generate report evidence

Contacts:
- Purpose: manage volunteers, vendors, partners, and emergency liaisons
- Data shown: name, type, responsibility, priority, phone, related venue/assets
- Primary actions: add contact, update emergency priority, link to asset

Alerts:
- Purpose: handle manual or sensor-originated warnings
- Data shown: severity, source, asset, time, status, owner
- Primary actions: acknowledge, assign, resolve, dismiss

Reports:
- Purpose: prepare project outcome and grant evidence packages
- Data shown: project, period, evidence count, missing sections, export status
- Primary actions: add evidence, generate draft, export package

## 13. UI Wireframe Intent

中文註釋：本節描述 UI 方向。這類產品應該像高頻率使用的公務/場域運維工具，資訊密度要足夠，狀態要清楚，不適合做成行銷型 landing page。

The interface should feel like a practical civic operations tool, not a marketing site or emergency spectacle.

- Layout model: left navigation, top venue selector, dense dashboard content area
- Information priority: status and action first, explanation second
- Interaction pattern: tables, status badges, filters, detail drawers, task creation modals
- Component rules: use compact cards for dashboard metrics; use tables for assets, supplies, alerts, and tasks; use timelines for equipment and drill history
- Density: medium to high for office workflows
- Responsive behavior: desktop-first; mobile optimized for inspections, photos, and quick updates
- Visual tone: calm, official, operational; avoid dramatic disaster imagery
- Accessibility notes: strong contrast, keyboard navigation, clear severity labels that do not rely on color alone

## 14. Permissions

中文註釋：本節定義角色與權限。因為這個產品會碰到公有場域、人員聯絡資料、設備狀態與報告證據，所以 MVP 階段就需要基本權限設計。

Roles:
- System Admin: manages organizations, venues, users, templates, and global settings
- Organization Admin: manages organization users, venues, and reports
- Venue Manager: manages venue records and approves closures
- Coordinator: creates and updates inspections, drills, supplies, alerts, tasks
- Vendor: updates assigned assets, inspections, tasks, and attachments only
- Viewer: reads dashboards and reports

Permission rules:
- external vendors cannot see unrelated contacts or reports
- report exports require Organization Admin or Venue Manager approval
- destructive deletion should be soft-delete only
- all status changes on critical records should be audited

## 15. Integrations

中文註釋：本節把整合分階段。MVP 先支援 CSV 與檔案上傳，POC 再做 webhook、通知或感測器 gateway，避免第一版被整合需求拖慢。

MVP:
- CSV import/export for assets, supplies, contacts, and inspections
- file upload for photos, PDF reports, and evidence

POC:
- webhook-based alert ingestion
- vendor maintenance update link
- LINE or email notification for assigned tasks
- simple sensor gateway adapter

Later:
- government reporting system integration
- GIS/map layer
- procurement or ERP integration
- identity provider integration

## 16. Non-Functional Requirements

中文註釋：本節列出非功能需求。對 B2G/B2B2G 產品來說，權限、稽核、個資、附件安全與組織資料隔離，會比一般 demo 更早變成採購或導入門檻。

Reliability:
- MVP should tolerate intermittent use and preserve drafts
- critical status updates should not be lost after upload failure

Security:
- role-based access control
- audit logs for critical records
- private attachments with expiring access URLs
- organization-level data isolation

Privacy:
- contact phone numbers and volunteer data should be treated as personal data
- exports should warn users when personal data is included

Performance:
- dashboard should load under 2 seconds for a single venue with normal records
- list pages should support filtering and pagination

Maintainability:
- modular domain design by venue, asset, inspection, alert, task, and report
- integration adapters should be isolated from core data models

## 17. Static MVP Generation Brief

中文註釋：本節可以直接當作靜態 MVP 生成 brief。它定義了假資料、互動、狀態與畫面，讓 AI agent 可以先做出可展示的 prototype，而不必先接後端。

Build a static web app simulation with fake data for 2 venues:

- Shuangxi Community Activity Center
- Mingde Elementary School Gymnasium

Fake data should include:
- 8 critical assets
- 20 supply items
- 5 inspection records
- 3 drill records
- 12 contacts
- 6 alerts
- 8 tasks
- 1 report package

Simulated interactions:
- switch venue
- filter assets by status and category
- acknowledge an alert
- create a follow-up task from an abnormality
- adjust supply quantity
- tag drill or inspection as report evidence
- generate a draft report preview

State handling:
- empty filtered results
- overdue inspection
- low supply
- unresolved critical alert
- completed task
- report missing evidence

## 18. Productization Notes

中文註釋：本節列出產品化方向。若 MVP/POC 成功，下一步可以朝多場域管理、模板化、廠商協作、報告版型、Excel 匯入遷移與公部門採購包裝前進。

Future productization should focus on:

- multi-venue portfolio operations for local governments or consultants
- template libraries by venue type
- partner/vendor workspace
- report template versioning
- audit log export
- field inspection mobile experience
- data import migration service from Excel
- packaged deployment for public-sector procurement
- pricing model by venue count, module, and integration needs

## 19. Assumptions and Open Questions

中文註釋：本節保留假設與未決問題，避免把早期推論寫成確定事實。這也是 `mvp-poc-spec-builder` skill 的重要精神：把不確定性顯性化，而不是假裝所有需求都已經清楚。

Assumptions:
- the first buyers are public-sector project operators, local governments, or vendors serving public venues
- users currently rely on Excel, paper, and disconnected vendor systems
- manual data entry is acceptable if it directly supports reporting and emergency readiness
- the first version does not need real-time sensor integration
- policy context and exhibition trends are provided as product positioning inputs and should be verified before use in sales material

Open questions:
- which venue type should be the first pilot: school, township office, community center, or public building?
- what report format is most valuable for the first customer?
- who owns data maintenance after a public project ends?
- what equipment categories are mandatory for the first asset registry?
- should the MVP support multiple venues from day one?
- do vendors need login accounts, magic links, or coordinator-mediated updates?

Decision risks:
- scope may expand into a full emergency command platform
- too many integrations could delay MVP validation
- report generation may become customer-specific too early
- public-sector procurement requirements may require security and hosting constraints earlier than expected

Suggested next validation step:
- run 3 discovery interviews: one venue manager, one disaster-prevention coordinator, and one equipment/maintenance vendor
- collect one real Excel asset list and one drill report
- build a static MVP around those documents before committing to backend implementation
