# Requirement Analysis Report: Dealer Lead Routing

## 1. Requirement Summary

The feature accepts customer lead submissions, validates required customer and vehicle-interest data, routes valid leads to eligible dealers, and preserves routing decisions for audit and CRM delivery.

## 2. Business Goal

Route each qualified customer lead to the best available dealer quickly and consistently while avoiding duplicate follow-ups and preserving operational traceability.

## 3. Actors and Personas

- Prospective buyer: submits a lead form and expects timely follow-up.
- Dealer: receives assigned leads for supported territory and brand.
- Internal operations user: reviews lead assignment and routing audit details.
- CRM integration: receives routed leads or retry events.

## 4. Clarified Acceptance Criteria

1. Valid lead submissions create a lead and assign an eligible dealer.
2. Dealer eligibility requires active status, matching territory, and matching vehicle brand.
3. When multiple dealers match, the dealer with the lowest current daily lead count is selected.
4. If daily lead count is tied, the highest priority-rank dealer is selected.
5. If no eligible dealer exists, the lead is saved with `Manual Review` status.
6. Missing or invalid required fields return field-level validation errors.
7. Duplicate submissions within 24 hours return the existing lead reference.
8. Successful routing stores assigned dealer, routing reason, timestamp, and rule version.
9. CRM delivery failures do not lose the lead; the lead is queued for retry.

## 5. Functional Rules

- Required fields are name, email, phone, postal code, vehicle interest, and marketing consent.
- Dealer territory is determined from postal code.
- Inactive dealers are excluded from routing.
- Dealer workload balancing uses current daily lead count.
- Priority rank is used only as a tie-breaker.
- Manual review is the fallback for unroutable leads.

## 6. Data and Validation Rules

- Email must use a valid email format.
- Phone must use an accepted phone format.
- Postal code must map to a supported routing region or trigger manual review.
- Marketing consent must be explicitly captured.
- Duplicate detection uses customer, vehicle interest, postal code, and a 24-hour window.

## 7. Integrations and Dependencies

- Dealer territory data
- Dealer status and priority configuration
- Lead persistence
- CRM delivery queue
- Authentication for internal lead and audit views

## 8. Edge Cases

- Multiple dealers with the same daily lead count and same priority rank
- Dealer becomes inactive during routing
- Postal code is valid but unsupported
- CRM outage after successful routing
- Duplicate request arrives concurrently

## 9. Non-Functional Requirements

- Normal lead submission response time should be under 2 seconds.
- Routing decisions must be auditable.
- Customer contact details must not appear in plain-text logs.
- Internal views must require authenticated access.

## 10. Missing Requirement Questions

1. What should happen if two dealers also tie on priority rank?
2. What exact phone and postal-code formats are supported?
3. Is marketing consent required for all lead types or only marketing follow-up?
4. Should duplicate detection use email, phone, or both?
5. What retry schedule applies for CRM delivery failures?
6. Who can manually reassign a lead from `Manual Review`?

## 11. Risks and Assumptions

Risks:

1. Territory and dealer configuration defects could route leads incorrectly.
2. Duplicate handling may be race-prone without idempotency or locking.
3. CRM failures could hide routed leads if retry visibility is weak.
4. Logging customer data could create privacy exposure.

Assumptions:

1. Dealer daily lead counts are available at routing time.
2. Priority rank is configured and stable.
3. `Manual Review` is an existing or accepted lead status.
