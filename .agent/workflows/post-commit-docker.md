---
description: Review and update Docker deployment configurations after commits
---

# Post-Commit Docker Review Workflow

Use this workflow after committing changes to evaluate and update Docker deployment strategies if needed.

## Pre-requisites

Ensure you have committed your latest changes to git before running this workflow.

## Steps

1. **Identify Changed Files**
   Run `git diff HEAD~1 --name-only` to identify which files were changed in the latest commit.

2. **Check for Docker-Related Changes**
   Determine if any of the following were modified:
   - `Dockerfile`, `Dockerfile.*`
   - `docker-compose*.yml` / `docker-compose*.yaml`
   - `.dockerignore`
   - Environment configuration files (`.env.*`)
   - Package dependencies (`package.json`, `requirements.txt`)
   - Application entry points or port configurations

3. **Analyze Application Changes Impact**
   For non-Docker file changes, assess if they require:
   - New environment variables
   - New service dependencies
   - Updated health check endpoints
   - Changed port configurations
   - New volume requirements

4. **Docker Configuration Review**
   Use the skill at `.agent/skills/docker-expert/SKILL.md` to:
   - Review Dockerfile optimization and multi-stage build patterns
   - Assess container security hardening (non-root user, minimal base images)
   - Evaluate layer caching and build performance
   - Check resource limits and health checks
   - Validate Docker Compose orchestration patterns

5. **Security Assessment**
   Review Docker configurations for:
   - Secrets management (no hardcoded credentials)
   - Base image security and updates
   - Non-root user configuration
   - Network isolation settings
   - Capability restrictions

6. **Performance Optimization**
   Identify opportunities for:
   - Image size reduction (distroless, Alpine, multi-stage)
   - Build cache optimization
   - Resource limit tuning
   - Health check improvements

7. **Apply Updates (if needed)**
   If changes are required:
   - Update Dockerfile with improvements
   - Update docker-compose.yml configurations
   - Update .dockerignore as needed
   - Document the changes made

8. **Validate Docker Configuration**
   // turbo
   Run `docker-compose config` to validate the compose file syntax.

9. **Summary Report**
   Provide a summary of:
   - Docker-related changes detected
   - Security improvements made
   - Performance optimizations applied
   - Any recommendations for future improvements
