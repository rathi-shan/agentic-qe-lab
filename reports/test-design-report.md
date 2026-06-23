# Test Design Report: Dealer Lead Routing

## 1. Scope

This report covers validation, dealer eligibility, routing selection, duplicate handling, manual-review fallback, routing audit visibility, and CRM retry behavior for the sample dealer lead routing story.

## 2. Clarified Acceptance Criteria

1. Valid lead submissions create a lead and assign an eligible dealer.
2. Eligible dealers must be active, support the customer's territory, and support the requested vehicle brand.
3. Multiple eligible dealers are sorted by lowest daily lead count, then highest priority rank.
4. No eligible dealer results in `Manual Review` status.
5. Invalid or missing required lead fields return field-level validation errors.
6. Duplicate submissions within 24 hours return the existing lead reference.
7. Routing audit details include assigned dealer, routing reason, timestamp, and rule version.
8. CRM outages queue the lead for retry without losing the saved lead.

## 3. Functional Scenarios

1. Valid lead routes to one eligible dealer.
2. Inactive dealer is excluded even when territory and brand match.
3. Dealer outside the postal-code territory is excluded.
4. Dealer with unsupported brand is excluded.
5. Dealer with lowest daily lead count wins when multiple dealers qualify.
6. Highest-priority dealer wins when daily lead counts are tied.
7. Lead is saved as `Manual Review` when no dealer qualifies.
8. Routing audit is stored after successful assignment.
9. CRM retry queue receives the routed lead when CRM delivery fails.

## 4. Negative Scenarios

1. Missing required field returns validation error.
2. Invalid email format returns validation error.
3. Invalid phone format returns validation error.
4. Unsupported postal code routes to manual review.
5. Duplicate submission within 24 hours returns existing lead reference.
6. Concurrent duplicate submissions do not create two active leads.
7. CRM outage does not fail or delete the lead after routing.
8. Internal audit request without authentication is rejected.

## 5. API Scenarios

1. `POST /api/leads` with valid payload returns created lead ID, routed status, and assigned dealer ID.
2. `POST /api/leads` with missing required fields returns `400` and field-level errors.
3. `POST /api/leads` with duplicate customer, vehicle interest, and postal code inside 24 hours returns the existing lead reference.
4. `POST /api/leads` with no eligible dealer returns saved lead ID and `Manual Review` status.
5. `GET /api/leads/{leadId}` returns lead status and dealer assignment for authorized users.
6. `GET /api/leads/{leadId}/routing-audit` returns routing reason, rule version, and timestamp for authorized users.
7. CRM integration failure returns a successful lead response with retry status recorded internally.
8. Unauthenticated internal lookup requests return `401`.

## 6. E2E Scenarios

1. Customer submits a valid lead and sees confirmation with routed status.
2. Customer submits invalid lead data and sees field-level errors.
3. Customer submits an unsupported postal code and the lead enters manual review.
4. Customer resubmits the same lead within 24 hours and receives duplicate handling.
5. Internal user opens the lead and verifies dealer assignment plus routing audit details.
6. CRM is unavailable and operations can see the lead queued for retry.

## 7. Data and Boundary Scenarios

1. Postal code at a territory boundary routes to the expected dealer.
2. Daily lead count tie falls back to priority rank.
3. Duplicate window boundary at exactly 24 hours follows the agreed rule.
4. Same customer with different vehicle interest is not treated as a duplicate unless required.
5. Same customer with different postal code is not treated as a duplicate unless required.

## 8. Automation Priority: High/Medium/Low

High:

- Valid lead routes to an eligible dealer.
- Invalid required fields return field-level validation errors.
- Ineligible dealers are excluded.
- Lowest daily lead count wins.
- No eligible dealer creates manual review lead.
- Duplicate lead returns existing lead reference.

Medium:

- Priority-rank tie-breaker.
- Internal routing audit visibility.
- CRM retry behavior.
- Authentication checks for internal lead and audit APIs.

Low:

- Detailed UI copy for confirmation and validation messages.
- Operations reporting display.
- Historical audit export formatting.

## 9. Manual-Only or Exploratory Scenarios

1. Explore dealer territory configuration with real-world postal-code samples.
2. Review logs to confirm customer contact details are masked.
3. Validate operational usability of manual review and CRM retry states.

## 10. Missing Requirement Questions

1. What should happen if dealers tie on both daily lead count and priority rank?
2. Should duplicate detection use email, phone, or both?
3. What exact response body is expected for duplicate submissions?
4. What retry policy applies to CRM delivery failures?
5. Which users can access routing audit details?

## 11. Risks and Assumptions

Risks:

1. Dealer eligibility logic touches configuration, routing, persistence, and integration concerns.
2. Duplicate detection may fail under concurrent requests.
3. CRM retry gaps could create operational blind spots.
4. Logging mistakes could expose customer contact data.

Assumptions:

1. Sample endpoints in the story are accepted API contracts.
2. Dealer routing data can be seeded for automated tests.
3. The app exposes stable `data-testid` selectors for lead form automation.
