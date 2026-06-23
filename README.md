# Agentic QE Lab

Agentic QE Lab is a small learning playground for building Quality Engineering agents that collaborate across an SDLC workflow.

The project uses a sample dealer lead routing story to show how one agent's output can become the next agent's input. It is intentionally lightweight: mostly Markdown prompts, sample reports, and draft Playwright scaffolding.

## What This Project Demonstrates

- Breaking a QA workflow into focused agents
- Turning a product story into clarified requirements
- Designing functional, negative, API, and E2E test scenarios
- Drafting automation from a test design without pretending missing app details exist
- Triaging failed tests using evidence and confidence levels
- Assessing release risk from requirements, coverage, defects, and missing evidence

## Agent Workflow

Run or study the agents in this order:

1. Requirement Analysis Agent
   - Prompt: `prompts/requirement-agent.md`
   - Input: `stories/dealer-lead-routing.md`
   - Output: `reports/requirement-analysis-report.md`

2. Test Design Agent
   - Prompt: `prompts/test-design-agent.md`
   - Input: `reports/requirement-analysis-report.md`
   - Output: `reports/test-design-report.md`

3. Automation Draft Agent
   - Prompt: `prompts/automation-draft-agent.md`
   - Input: `reports/test-design-report.md`
   - Output: `tests/e2e/dealer-lead-routing.spec.ts`

4. Failure Triage Agent
   - Prompt: `prompts/defect-triage-agent.md`
   - Input: test output, logs, reports, or bug details
   - Output: `reports/failure-triage-report.md`

5. Release Risk Agent
   - Prompt: `prompts/release-risk-agent.md`
   - Input: requirements, test design, automation status, failures, and release evidence
   - Output: `reports/release-risk-report.md`

## Project Structure

```text
.
|-- prompts/
|   |-- requirement-agent.md
|   |-- test-design-agent.md
|   |-- automation-draft-agent.md
|   |-- defect-triage-agent.md
|   |-- release-risk-agent.md
|   `-- pr-review-agent.md
|-- reports/
|   |-- requirement-analysis-report.md
|   |-- test-design-report.md
|   |-- failure-triage-report.md
|   `-- release-risk-report.md
|-- stories/
|   `-- dealer-lead-routing.md
|-- tests/
|   `-- e2e/
|       `-- dealer-lead-routing.spec.ts
`-- README.md
```

## How To Use This Lab

1. Start by reading `stories/dealer-lead-routing.md`.
2. Open each prompt in `prompts/` and notice the agent's mission, inputs, outputs, and quality bar.
3. Compare each report in `reports/` to the artifact that came before it.
4. Trace one requirement from the story into the requirement report, test design report, draft automation, triage report, and release risk report.
5. Modify the story and rerun the same workflow to see how downstream artifacts should change.

## Notes About The Draft Tests

`tests/e2e/dealer-lead-routing.spec.ts` is a Playwright scaffold, not a runnable production test suite.

The tests are intentionally marked with `test.skip` because this repository does not include a real application, real routes, real fixtures, or stable `data-testid` selectors yet. The scaffold is meant to teach how an Automation Draft Agent can produce useful next-step test structure while keeping unknown details visible as TODOs.

## Suggested Learning Exercises

- Add a second story under `stories/` and run the same five-agent workflow.
- Improve one agent prompt and compare the quality of the generated report.
- Add sample API test scaffolds under `tests/api/`.
- Turn one skipped Playwright test into a runnable test after adding a small demo app.
- Use `prompts/pr-review-agent.md` to review your own changes from a QE perspective.

## Current Status

This project is a learning artifact, not a production QA framework. It is ready to commit as a first version of an agentic QE workflow playground.
