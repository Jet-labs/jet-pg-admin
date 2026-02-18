---
description: Master workflow to run all post-commit checks (docs, review, docker)
---

# Post-Commit Master Workflow

This is the main entry point for running all post-commit workflows. Use this after committing changes to run comprehensive documentation, code review, and deployment checks.

## Pre-requisites

Ensure you have committed your latest changes to git before running this workflow.

## Steps

1. **Confirm Latest Commit**
   Run `git log -1 --oneline` to confirm the latest commit.

2. **Get Changed Files**
   Run `git diff HEAD~1 --name-only` to identify all changed files.

3. **Run Documentation Workflow**
   Execute the workflow at `.agent/workflows/post-commit-docs.md` to:
   - Generate/update code documentation
   - Generate/update API documentation  
   - Update the Docusaurus site

4. **Run Code Review Workflow**
   Execute the workflow at `.agent/workflows/post-commit-review.md` to:
   - Perform architecture review
   - Run code quality checks
   - Identify security issues

5. **Run Docker Review Workflow**
   Execute the workflow at `.agent/workflows/post-commit-docker.md` to:
   - Review Docker configurations
   - Apply optimizations if needed
   - Validate deployment setup

6. **Consolidated Summary**
   Provide a unified summary of all workflow outputs:
   
   ### Documentation Updates
   - Files created/updated
   - API changes documented
   
   ### Code Review Findings
   - Critical issues
   - Warnings
   - Suggestions
   
   ### Docker Updates
   - Configuration changes
   - Security improvements
   - Optimization opportunities

7. **Action Items**
   List any required follow-up actions prioritized by importance.
