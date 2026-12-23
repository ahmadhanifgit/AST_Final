# AI in Software Testing

Short notes for the viva. Everything described here was really run in this project on 2026-12-23.

## The complete workflow

```
Planner Agent -> Test Plan -> Generator Agent -> Automated Tests -> Test Execution
              -> Healer Agent -> Repaired Tests -> Verification
```

1. The **Planner** explores the website and writes a test plan.
2. The **Generator** reads the plan and writes test scripts.
3. We run the tests.
4. If a test fails because of the script, the **Healer** finds the reason and repairs it.
5. A person runs the tests again and checks the changes.

## 1. Artificial Intelligence in software testing

- **Definition:** using AI to help plan, write and repair tests.
- **Purpose:** to save time on repeated work.
- **In this project:** AI planned tests, wrote five scripts and repaired one locator.
- **Files:** `specs/`, `tests/ai/`
- **Evidence:** `evidence/ai/`
- **Viva answer:** "AI helps the tester. The tester still checks the result."

## 2. Playwright MCP

- **Definition:** MCP means **Model Context Protocol**. It is a standard way for an AI to use outside tools. Playwright MCP gives the AI a real browser.
- **Purpose:** the AI can see and use the website instead of guessing.
- **How it connects:** AI sends a tool call -> MCP server runs Playwright code -> browser acts -> the result returns to the AI.
- **In this project:** the AI searched for a product and added it to the cart.
- **Example:** `npx @playwright/mcp@latest`
- **Files:** `.mcp.json`, `docs/MCP-SETUP.md`
- **Evidence:** `evidence/ai/mcp/`
- **Viva answer:** "MCP is the bridge between the AI and the browser."

### Playwright and Playwright MCP

| Playwright | Playwright MCP |
| --- | --- |
| A library for writing tests | A server that gives browser tools to an AI |
| A person writes the steps | The AI chooses the steps |
| Same steps on every run | Steps can change |
| Creates test reports | Does not create test reports |

## 3. Playwright AI Agents

- **Definition:** an agent is an AI with instructions, tools and one goal.
- **Purpose:** each agent does one part of the testing work.
- **In this project:** three official agents were created by this command:

  ```
  npx playwright init-agents --loop=claude --project=chromium
  ```

- **Files:** `.claude/agents/`, start page for the agents: `tests/seed.spec.js`
- **Evidence:** `evidence/ai/init-agents-output.txt`
- **Viva answer:** "The agents are official Playwright files. They are not JavaScript functions that I wrote."

### Planner Agent

- **Definition:** explores the website and writes a test plan.
- **Purpose:** to decide what to test.
- **In this project:** it wrote 14 scenarios, PLAN-001 to PLAN-014. It also found that the cart accepts quantity 0 and -1.
- **Example from the plan:** `PLAN-005 Search for an existing product`
- **File:** `specs/automation-exercise-test-plan.md`
- **Evidence:** `evidence/ai/planner/planner-session-log.md`
- **Viva answer:** "The Planner answers the question: what should we test?"

### Generator Agent

- **Definition:** turns the plan into test scripts. It tries each step in a real browser first.
- **Purpose:** to write tests faster.
- **In this project:** it wrote AI-GEN-001 to AI-GEN-005.
- **Example:** `npm run test:ai:generated`
- **Files:** `tests/ai/generated/`
- **Evidence:** `evidence/ai/generator/`
- **Viva answer:** "The Generator answers the question: how do we write this test?"

### Healer Agent

- **Definition:** runs a failing test, finds the reason and repairs the script.
- **Purpose:** to fix tests after a page changes. This is called **test healing**.
- **In this project:** a wrong locator was added on purpose in AI-HEAL-001. This was a controlled demonstration, not a website defect.
- **Example:** `npm run test:ai:healer`
- **File:** `tests/ai/healer/login-locator.spec.js`
- **Evidence:** `evidence/ai/healer/`
- **Viva answer:** "The Healer answers the question: why did this test fail, and how do we fix the script?"

## 4. AI-generated test automation

- **Definition:** test scripts written by an AI instead of a person.
- **Purpose:** a quick first version of a test.
- **In this project:** three generated tests are compared with three manual tests.
- **Files:** `tests/ai/generated/`, `tests/ai/comparison/manual.spec.js`
- **Evidence:** `docs/MANUAL-VS-AI-COMPARISON.md`
- **Viva answer:** "Manual tests reuse my Page Objects. The AI tests repeat their locators in each file."

## 5. Advantages and limitations

| Advantages | Limitations |
| --- | --- |
| Quick first version | Can misunderstand what the test should check |
| Finds cases a person may forget | Repeats code instead of using Page Objects |
| Checks locators in a real browser | Needs an AI account and internet |
| Can repair simple locator problems | Two runs can give different results |

## 6. Why a person must check the work

- AI can write a test that passes but checks the wrong thing.
- The Healer could hide a real website defect by changing the test.
- Private data must not be put into prompts or logs. In this project, the password of a deleted fake account was hidden in the Planner log.

**Viva answer:** "AI writes and suggests. The tester is responsible."
