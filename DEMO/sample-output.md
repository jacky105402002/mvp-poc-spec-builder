# AI-Ready MVP/POC Spec

## 1. Product Summary

An internal booking operations dashboard for a small home-cleaning company. It helps the owner and dispatch coordinators review bookings, adjust schedules, and assign cleaners using a static MVP with fake data.

## 2. Problem Statement

Bookings are currently collected through LINE and phone calls, then manually copied into a shared spreadsheet. The schedule is often inconsistent, causing wrong assignments, delayed updates, and extra coordination when customers change time slots.

## 3. Target Users

Owner: Reviews today's operations, upcoming workload, and scheduling issues. Uses the tool daily and needs fast scanning.

Dispatch coordinator: Assigns cleaners, updates booking status, and handles customer time changes. Uses the tool multiple times per day.

Cleaner: Needs a daily assigned job list in a later version. Not part of the first static MVP.

## 4. MVP Validation Goal

Hypothesis: A single booking dashboard with clear status and assignment visibility can reduce schedule confusion for the owner and dispatch coordinators.

Success signal: Stakeholders can review today's bookings, identify unassigned jobs, and understand how rescheduling would work without using the spreadsheet.

## 5. POC Validation Goal

Feasibility claim: The company workflow can be represented as structured booking, customer, service, cleaner, and assignment records.

Non-goal: Proving real-time LINE, phone, payment, or notification integration.

## 6. Core User Flows

```text
Owner
-> opens dashboard
-> reviews today's bookings and alerts
-> checks unassigned or changed bookings
-> confirms the day is operationally ready
```

```text
Dispatch coordinator
-> opens booking list
-> filters to unassigned bookings
-> selects a booking
-> assigns a cleaner
-> booking status updates in the interface
```

## 7. Functional Scope

### Must Have

- Dashboard summary for today's bookings
- Booking list with status, time, customer, district, service type, and assigned cleaner
- Booking detail panel or page
- Cleaner assignment simulation
- Reschedule simulation
- Fake data and static navigation

### Should Have

- Filters for date, status, and assigned cleaner
- Alert area for changed or unassigned bookings
- Simple cleaner availability indicator

### Later

- Cleaner mobile daily list
- Customer-facing booking form
- LINE notification integration
- Real database and authentication

### Explicitly Out of Scope

- Online payment
- Customer accounts
- Real-time messaging
- Route optimization

## 8. Screen Inventory

Dashboard: Shows today's booking count, unassigned bookings, changed bookings, cleaner capacity, and next few appointments.

Bookings: Dense operational table with filters, status badges, and row actions for assigning or rescheduling.

Booking Detail: Shows customer contact, service address, requested time, service type, notes, status history, and assignment controls.

Cleaners: Shows cleaner name, availability, district preference, and assigned booking count.

## 9. UI Wireframe Intent

This is a high-frequency operations tool. Use a quiet SaaS-style layout with left navigation, a compact top toolbar, dense tables, status badges, and clear row actions. Avoid a landing-page hero or decorative marketing sections.

## 10. Static MVP Generation Brief

Generate a static web app with fake booking data. Simulate filter changes, assignment changes, and reschedule changes in local state. Include empty states for no filtered results and visible status differences for pending, assigned, rescheduled, completed, and canceled bookings.

## 11. Data Model Candidates

Booking:
- id, customerId, serviceType, address, district, requestedStartTime, requestedEndTime, status, assignedCleanerId, notes

Customer:
- id, name, phone, preferredContactMethod

Cleaner:
- id, name, activeDistricts, availabilityStatus, dailyCapacity

Assignment:
- id, bookingId, cleanerId, assignedAt, assignedBy, status

## 12. API / Backend Assumptions

Likely resources: bookings, customers, cleaners, assignments, schedule changes.

Authentication can be internal-only in the first backend version. Authorization will eventually need owner and coordinator roles.

## 13. Productization Notes

Future productization should consider role permissions, audit logs for schedule changes, customer privacy, notification integrations, import/export from spreadsheets, and cleaner mobile access.

## 14. Assumptions and Open Questions

Assumptions:
- Dispatch coordinators are the primary daily users.
- Customers do not interact with the MVP directly.

Open questions:
- How are cleaner working hours and service areas currently decided?
- What booking statuses does the company already use?
- Which spreadsheet columns must be preserved?
