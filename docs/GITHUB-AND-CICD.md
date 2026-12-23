# GitHub and CI/CD

Repository: https://github.com/ahmadhanifgit/AST_Final

## The project workflow

```
Code Changes -> Git Commit -> Git Push -> GitHub Actions -> Dependency Installation
             -> Browser Installation -> Automated Tests -> HTML Report -> Test Artifacts
```

## Git and GitHub

| Git | GitHub |
| --- | --- |
| A program on the computer | A website |
| Saves the history of the code | Stores the repository online |
| Works without internet | Needs internet |

| Concept | Simple definition | Purpose | Example in this project |
| --- | --- | --- | --- |
| Git | Version control program | Keeps the history of changes | `git --version` |
| GitHub | Website for Git repositories | Share code and run CI | `AST_Final` |
| Repository | A project folder that Git tracks | Keeps code and history together | `git init -b main` |
| Commit | A saved version with a message | Shows what changed | `git log --oneline` |
| Branch | A separate line of work | Change code safely | `main` |
| Remote | The online copy | Share the project | `git remote -v` |
| `git clone` | Downloads a repository | Start on a new computer | `git clone https://github.com/ahmadhanifgit/AST_Final.git` |
| `git add` | Chooses files for the next commit | Controls what is saved | `git add README.md` |
| `git commit` | Saves the chosen files | Creates a version | `git commit -m "Implement API testing"` |
| `git push` | Sends commits to GitHub | Updates the online copy | `git push origin main` |
| `git pull` | Brings new commits from GitHub | Updates the local copy | `git pull origin main` |
| `.gitignore` | List of files Git must skip | Keeps private and large files out | `.env`, `node_modules/` |

File: `.gitignore`. Evidence: `evidence/github/`.

## CI/CD

| Concept | Simple definition | Purpose |
| --- | --- | --- |
| CI/CD | Automatic checking and preparing of code | Find problems early |
| Continuous Integration | Every change is tested automatically | Used in this project |
| Continuous Delivery | Tested code is always ready to release | Not used: this project has no app to release |

## GitHub Actions

File: `.github/workflows/playwright.yml`

| Concept | Simple definition | Example in this project |
| --- | --- | --- |
| GitHub Actions | GitHub's automation service | Runs the tests |
| Workflow | One automatic process | `Playwright Tests` |
| YAML file | A settings file that uses spaces for structure | `playwright.yml` |
| Runner | The computer that does the work | `ubuntu-latest`, `windows-latest` |
| Job | A group of steps on one runner | `test`, `visual` |
| Step | One action or command | `run: npm ci` |
| Artifact | A file saved after the run | `playwright-report` |
| Secret | A private value stored by GitHub | Not needed: tests make their own fake accounts |

A secret would be used like this: `${{ secrets.TEST_PASSWORD }}`

## How the tests run on GitHub

1. The workflow starts on a push, on a pull request, or by hand (`workflow_dispatch`).
2. The runner downloads the code and installs Node.js.
3. `npm ci` installs the exact packages from `package-lock.json`.
4. Playwright installs the browsers.
5. The tests run and the HTML report is created.
6. The report is uploaded, even when a test fails (`if: always()`).

## Decisions made for CI

- **Two jobs:** the baseline pictures were made on Windows, and Linux draws text differently. So the visual tests run on Windows and everything else runs on Ubuntu. Baselines are never updated in CI.
- **Traces are off in CI:** a trace contains session cookies, and artifacts of a public repository can be downloaded by others. Screenshots and videos are still saved.
- **Known failure:** RES-006 Tablet fails because of a real website defect. It is not hidden, so the workflow shows red while the defect exists.

## Security

- No password, token or `.env` file is in the repository.
- Tests create fake accounts with unique emails and delete them.
