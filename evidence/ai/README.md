# AI Evidence

All files here come from real runs on 2026-12-23. The session logs were copied by a script from the Claude Code session.

| Folder | Purpose | Tool | Test cases |
| --- | --- | --- | --- |
| `mcp/` | Screenshots, page snapshots and log of the MCP demonstration | Playwright MCP | No test case (exploring) |
| `planner/` | Log of the Planner Agent. Its plan is `specs/automation-exercise-test-plan.md` | Planner Agent | PLAN-001 to PLAN-014 |
| `generator/` | Log of the Generator Agent and the first run of its tests | Generator Agent | AI-GEN-001 to AI-GEN-005 |
| `healer/` | Files from before and after the repair | Healer Agent | AI-HEAL-001 |
| `comparison/` | Log of the manual and AI tests run together | Playwright | COMP-001 to COMP-003, AI-GEN-002, 003, 005 |

`init-agents-output.txt` is the output of the command that created the agents.
`original-seed.spec.ts.txt` is the original seed file. The project uses a JavaScript version, `tests/seed.spec.js`.

## Healer files

| File | Content |
| --- | --- |
| `original-failing-script.js` | The script with the wrong locator. It is outside `tests/`, so it never runs by accident |
| `failure-log.txt`, `failure-screenshot.png` | The real failure |
| `healer-session-log.md` | What the Healer did |
| `healed-script.js` | The script after the Healer repaired it |
| `before-and-after.diff` | The difference between both scripts |
| `healed-run-log.txt` | A separate run after the repair |

## How to repeat the demonstration

1. Open the project in Claude Code and allow the two MCP servers.
2. **MCP:** ask it to use the `playwright` tools to search for "Blue Top" and add it to the cart.
3. **Planner:** ask it to use the `playwright-test-planner` agent to write a test plan.
4. **Generator:** ask it to use the `playwright-test-generator` agent for one scenario of the plan.
5. **Healer:** copy `healer/original-failing-script.js` to `tests/ai/healer/login-locator.spec.js`, then ask for the `playwright-test-healer` agent.
6. Run the tests with `npm run test:ai`.

The AI may choose other steps or locators next time.
