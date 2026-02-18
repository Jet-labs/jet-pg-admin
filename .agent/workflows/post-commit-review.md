---
description: Run architecture and code review on recent commit changes
---

# Post-Commit Code Review Workflow

Use this workflow after committing changes to perform comprehensive architecture and code quality review.

## Pre-requisites

Ensure you have committed your latest changes to git before running this workflow.

## Steps

1. **Identify Changed Files**
   Run `git diff HEAD~1 --name-only` to identify which files were changed in the latest commit.

2. **Categorize Changes by Impact**
   - **High Impact**: Schema changes, authentication/authorization, API contracts, core services
   - **Medium Impact**: Business logic, controllers, significant UI changes
   - **Low Impact**: Styling, documentation, minor refactoring

3. **Architecture Review (for High/Medium Impact changes)**
   Use the skill at `.agent/skills/architect-review/SKILL.md` to:
   - Evaluate architectural patterns and bounded context boundaries
   - Assess scalability and maintainability impacts
   - Identify architectural violations and anti-patterns
   - Review service boundaries and data isolation
   - Provide recommendations with tradeoffs

4. **Code Review**
   Use the skill at `.agent/skills/code-reviewer/SKILL.md` to:
   - Analyze code for security vulnerabilities (OWASP Top 10)
   - Review performance implications (N+1 queries, memory leaks)
   - Check coding standards and SOLID principles
   - Identify code smells and refactoring opportunities
   - Review error handling and resilience patterns
   - Validate test coverage adequacy

5. **Security Audit (if applicable)**
   For changes involving:
   - Authentication/Authorization
   - API endpoints
   - Database queries
   - File uploads
   - External integrations
   
   Perform additional security-focused review covering:
   - Input validation and sanitization
   - SQL injection prevention
   - XSS and CSRF protection
   - Secrets management

6. **Generate Review Report**
   Create a structured review report with:
   - **Critical Issues**: Must fix before deployment
   - **Warnings**: Should address soon
   - **Suggestions**: Best practice improvements
   - **Positive Notes**: Well-implemented patterns

7. **Summary**
   Provide actionable recommendations prioritized by severity.
