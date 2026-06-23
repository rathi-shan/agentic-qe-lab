# Story: Dealer Lead Routing

## User Story

As a prospective vehicle buyer, I want my lead request routed to the right dealer so that I can receive a timely follow-up from a dealer who can support my location and vehicle interest.

## Background

The lead form collects customer contact details, location, vehicle interest, and consent. After submission, the lead routing service selects an eligible dealer and stores the routing decision for audit and downstream CRM delivery.

## Acceptance Criteria

1. Given a customer submits a valid lead with name, email, phone, postal code, vehicle interest, and marketing consent, when the lead is submitted, then the system creates the lead and assigns it to an eligible dealer.
2. Given the postal code maps to a dealer territory, when routing runs, then only active dealers serving that territory are eligible.
3. Given multiple active dealers serve the same territory and vehicle brand, when routing runs, then the dealer with the lowest current daily lead count is selected.
4. Given there is a tie in daily lead count, when routing runs, then the dealer with the highest priority rank is selected.
5. Given no eligible dealer is available, when the lead is submitted, then the lead is saved with status `Manual Review` and no dealer is assigned.
6. Given required customer fields are missing or invalid, when the lead is submitted, then the system rejects the submission with field-level validation errors.
7. Given the same customer submits the same vehicle interest and postal code within 24 hours, when the lead is submitted again, then the system prevents a duplicate lead and returns the existing lead reference.
8. Given routing succeeds, when the lead record is viewed internally, then the assigned dealer, routing reason, timestamp, and rule version are visible.
9. Given the dealer CRM integration is unavailable, when routing succeeds, then the lead remains saved and is queued for CRM retry.

## API Notes

- Lead submission endpoint: `POST /api/leads`
- Lead lookup endpoint: `GET /api/leads/{leadId}`
- Internal routing audit endpoint: `GET /api/leads/{leadId}/routing-audit`

## Non-Functional Requirements

- Lead submission should complete within 2 seconds under normal load.
- Routing decisions must be logged with enough detail to investigate disputes.
- Customer contact details must not be written to plain-text application logs.
- Internal lead and audit views require authenticated access.

## Out of Scope

- Dealer onboarding and territory configuration UI
- CRM retry worker implementation details
- Manual review queue UI design
