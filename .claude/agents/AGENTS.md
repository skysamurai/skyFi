# Agent Skills Index

This file lists all available skills for AI agents. Skills are organized by category.

## 🕷️ Apify Skills (Web Scraping & Automation)

| Skill | Location | Description |
|-------|----------|-------------|
| `apify-actor-development` | `skills/domains/apify/apify-actor-development/SKILL.md` | Develop, debug, and deploy Apify Actors |
| `apify-actorization` | `skills/domains/apify/apify-actorization/SKILL.md` | Convert existing projects into Apify Actors |
| `apify-audience-analysis` | `skills/domains/apify/apify-audience-analysis/SKILL.md` | Analyze audience demographics across social media |
| `apify-brand-reputation-monitoring` | `skills/domains/apify/apify-brand-reputation-monitoring/SKILL.md` | Track reviews, ratings, sentiment across platforms |
| `apify-competitor-intelligence` | `skills/domains/apify/apify-competitor-intelligence/SKILL.md` | Analyze competitor strategies, content, pricing |
| `apify-content-analytics` | `skills/domains/apify/apify-content-analytics/SKILL.md` | Track engagement metrics and campaign ROI |
| `apify-ecommerce` | `skills/domains/apify/apify-ecommerce/SKILL.md` | Scrape e-commerce data for pricing intelligence |
| `apify-influencer-discovery` | `skills/domains/apify/apify-influencer-discovery/SKILL.md` | Find and evaluate influencers for partnerships |
| `apify-lead-generation` | `skills/domains/apify/apify-lead-generation/SKILL.md` | Generate B2B/B2C leads from various platforms |
| `apify-market-research` | `skills/domains/apify/apify-market-research/SKILL.md` | Analyze market conditions and consumer behavior |
| `apify-trend-analysis` | `skills/domains/apify/apify-trend-analysis/SKILL.md` | Discover and track emerging trends |
| `apify-ultimate-scraper` | `skills/domains/apify/apify-ultimate-scraper/SKILL.md` | Universal AI-powered web scraper |

## 📋 Planning Skills

| Skill | Location | Description |
|-------|----------|-------------|
| `project-planning` | `skills/planning/project-planning.md` | Interview about new project → fill Project Knowledge |
| `user-spec-planning` | `skills/planning/user-spec-planning.md` | Create user-spec.md with requirements |
| `tech-spec-planning` | `skills/planning/tech-spec-planning.md` | Create tech-spec.md with architecture and plan |
| `task-decomposition` | `skills/planning/task-decomposition.md` | Break tech-spec into atomic tasks |

## 💻 Development Skills

| Skill | Location | Description |
|-------|----------|-------------|
| `code-writing` | `skills/development/code-writing.md` | Process of writing code with TDD |
| `code-reviewing` | `skills/development/code-reviewing.md` | Methodology for code review |
| `test-master` | `skills/development/test-master.md` | Testing strategy and quality |
| `feature-execution` | `skills/development/feature-execution.md` | Orchestrate feature execution |

## 🔒 Quality & Security Skills

| Skill | Location | Description |
|-------|----------|-------------|
| `security-auditor` | `skills/quality/security-auditor.md` | Security audit per OWASP Top 10 |
| `pre-deploy-qa` | `skills/quality/pre-deploy-qa.md` | Pre-deployment testing |
| `post-deploy-qa` | `skills/quality/post-deploy-qa.md` | Post-deployment verification |

## 🏗️ Infrastructure & Documentation Skills

| Skill | Location | Description |
|-------|----------|-------------|
| `infrastructure-setup` | `skills/infrastructure/infrastructure-setup.md` | Setup project infrastructure |
| `deploy-pipeline` | `skills/infrastructure/deploy-pipeline.md` | Setup CI/CD pipeline |
| `documentation-writing` | `skills/infrastructure/documentation-writing.md` | Manage Project Knowledge |

## 🧠 Meta Skills

| Skill | Location | Description |
|-------|----------|-------------|
| `skill-master` | `skills/meta/skill-master.md` | Create and update skills |
| `prompt-master` | `skills/meta/prompt-master.md` | Write and improve prompts |
| `skill-test-designer` | `skills/meta/skill-test-designer.md` | Design test scenarios for skills |
| `skill-tester` | `skills/meta/skill-tester.md` | Execute test scenarios |

## 🔌 MCP Servers

- **Apify MCP** (`mcp/apify/`) - Run Apify Actors directly from AI agents. Requires `APIFY_TOKEN`
- **Context7 MCP** - Get up-to-date documentation for libraries

## 📟 Commands

Available commands in `commands/`:

| Command | File | Description |
|---------|------|-------------|
| `/init-project` | `commands/init-project.md` | Create project structure, init git, create GitHub repo |
| `/init-project-knowledge` | `commands/init-project-knowledge.md` | Interview → fill Project Knowledge |
| `/new-user-spec` | `commands/new-user-spec.md` | Create user specification |
| `/new-tech-spec` | `commands/new-tech-spec.md` | Create technical specification |
| `/decompose-tech-spec` | `commands/decompose-tech-spec.md` | Break tech-spec into tasks |
| `/do-task` | `commands/do-task.md` | Execute one task with TDD |
| `/do-feature` | `commands/do-feature.md` | Execute all tasks in parallel |
| `/write-code` | `commands/write-code.md` | Quick code without spec |
| `/done` | `commands/done.md` | Complete feature, update docs |
| `/create-actor` | `commands/create-actor.md` | Create Apify Actor (from agent-skills) |

## 📁 Project Knowledge Structure

Project documentation in `.claude/skills/project-knowledge/references/`:

| File | Content |
|------|---------|
| `project.md` | Project purpose, audience, key features |
| `architecture.md` | Tech stack, structure, data model |
| `patterns.md` | Code conventions, testing strategy |
| `deployment.md` | Platform, CI/CD, environment variables |

## 🚀 Quick Start

1. **New project**: `/init-project` → `/init-project-knowledge`
2. **New feature**: `/new-user-spec` → `/new-tech-spec` → `/decompose-tech-spec` → `/do-feature` → `/done`
3. **Quick task**: `/write-code`

## 🖥️ Supported AI Assistants

- **Claude Code** - via `.claude-plugin/` and `commands/`
- **Cursor** - via `adapters/cursor/settings.json`
- **Gemini CLI** - via `gemini-extension.json`
- **Codex** - via this `agents/AGENTS.md` file
