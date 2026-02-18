---
description: Generate and update code + API documentation after a git commit
---

# Post-Commit Documentation Workflow

Use this workflow after committing changes to automatically generate and update project documentation in the `/docs` Docusaurus site.

## Pre-requisites

Ensure you have committed your latest changes to git before running this workflow.

## Steps

1. **Identify Changed Files**
   Run `git diff HEAD~1 --name-only` to identify which files were changed in the latest commit.
   
2. **Analyze Backend Changes**
   If any files in `apps/backend/` were changed, note which modules are affected (e.g., controllers, services, routes).

3. **Analyze Frontend Changes**
   If any files in `apps/frontend/` or `packages/` were changed, note which components or features are affected.

4. **Generate Code Documentation**
   Use the skill at `.agent/skills/code-documentation-doc-generate/SKILL.md` to:
   - Create or update documentation for the affected modules
   - Extract information from code, configs, and comments
   - Generate docs with consistent terminology and structure
   - Ensure documentation follows the project's existing patterns in `/docs`

5. **Generate API Documentation**
   Use the skill at `.agent/skills/api-documenter/SKILL.md` to:
   - Update OpenAPI specifications for changed REST endpoints (if applicable)
   - Update AsyncAPI specifications for changed WebSocket events (if applicable)
   - Generate code examples for multiple languages
   - Ensure API documentation is consistent with the existing `/docs/docs/api-reference/` structure

6. **Update Docusaurus Site**
   - Place generated documentation in the appropriate location under `docs/docs/`
   - Update sidebar configuration in `docs/sidebars.js` if new pages were added
   - Ensure all internal links are valid

7. **Validate Documentation**
   // turbo
   Run `cd docs && npm run build` to validate the Docusaurus build succeeds.

8. **Summary Report**
   Provide a summary of:
   - Which documentation files were created or updated
   - Any API specification changes
   - Any warnings or issues found during validation
