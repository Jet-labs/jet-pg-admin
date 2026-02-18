---
description: Quick code review for staged changes before committing
---

# Quick Review Workflow

Use this workflow BEFORE committing to get a quick review of your staged changes.

## Steps

1. **Get Staged Changes**
   // turbo
   Run `git diff --cached --name-only` to list staged files.

2. **Get Detailed Diff**
   // turbo
   Run `git diff --cached` to see the actual changes.

3. **Quick Code Review**
   Use the skill at `.agent/skills/code-reviewer/SKILL.md` to perform a focused review:
   - Check for obvious bugs or typos
   - Identify security concerns
   - Review error handling
   - Check naming conventions
   - Identify missing validations

4. **Provide Feedback**
   Provide quick, actionable feedback:
   - **Blockers**: Issues that should be fixed before committing
   - **Notes**: Things to be aware of but not blocking
   - **OK to Commit**: Confirmation if no issues found

5. **Suggested Commit Message** (optional)
   Based on the changes, suggest a descriptive commit message following conventional commits format.
