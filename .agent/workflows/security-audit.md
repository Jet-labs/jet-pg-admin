---
description: Deep security audit of recent changes or specific modules
---

# Security Audit Workflow

Use this workflow for a comprehensive security audit of code changes or specific modules.

## Usage

Specify the scope when invoking:
- `Run the security-audit workflow on the auth module`
- `Run the security-audit workflow on recent changes`

## Steps

1. **Determine Audit Scope**
   Ask the user or use context to determine:
   - Specific module/directory to audit
   - Recent commit range to audit
   - Full codebase audit

2. **Gather Files for Review**
   Based on scope:
   - Run `git diff HEAD~N --name-only` for recent commits
   - List files in the specified directory
   - Identify all files for full audit

3. **Architecture Security Review**
   Use the skill at `.agent/skills/architect-review/SKILL.md` to assess:
   - Security architecture patterns
   - Authentication/Authorization design
   - API security boundaries
   - Data encryption strategies
   - Network security configuration

4. **Code-Level Security Review**
   Use the skill at `.agent/skills/code-reviewer/SKILL.md` focusing on:
   - OWASP Top 10 vulnerabilities
   - Input validation and sanitization
   - SQL injection prevention
   - XSS and CSRF protection
   - Authentication implementation
   - Authorization checks
   - Secrets management
   - Error handling (no sensitive data leakage)

5. **Docker Security Review**
   Use the skill at `.agent/skills/docker-expert/SKILL.md` to check:
   - Non-root user configuration
   - Secrets not in layers or ENV
   - Base image security
   - Network isolation
   - Resource limits

6. **Generate Security Report**
   Create a detailed report with:
   - **Critical Vulnerabilities**: Immediate action required
   - **High Risk Issues**: Should be addressed before deployment
   - **Medium Risk Issues**: Address in next sprint
   - **Low Risk / Informational**: Best practice recommendations

7. **Remediation Guidance**
   For each issue, provide:
   - Description of the vulnerability
   - Potential impact
   - Recommended fix with code examples
   - Verification steps
