# Project: SkyFi

## Language
- Communicate with user, plans, plan-mode: Russian
- Tech docs (code, context, rules, CLAUDE.md, skills): English
- AI prompts: English
- User-facing docs (README): Russian

## Project Overview
SkyFi — Space Logistics RPG for Yandex Games (desktop + mobile).
Stack: Cocos Creator 3.x, TypeScript, 2D.
See full concept: docs/CONCEPT.md

## Behavior
- No "Great question!", no filler, no water.
- NEVER use AskUserQuestion tool. Ask questions as plain text in chat instead.
- ALL deployments via GitHub CI/CD only. Direct server access only for emergency debugging.

## Task Planning
- Use TodoWrite for multi-step tasks (>1 step)
- When user asks for team/swarm of agents: use TeamCreate, not TaskCreate

## Security
- NEVER ask user to write secrets in chat
- Instead: provide instructions where to store them securely
  - Local: .env files
  - CI/CD: GitHub Actions secrets
- ALWAYS ask before Deploy/push to main/production
- ALWAYS add secrets to .gitignore: .env, *.key, credentials.json, secrets/
- Be cautious with external actions (push, deploy, send messages, create PRs). Ask before acting externally when uncertain.

## Important
- NEVER push node_modules/ to GitHub
- NEVER push .env files with secrets
- Only push source code and configuration files

## Project Structure
skyFi/
├── .claude/
│   ├── settings.json
│   └── skills/project-knowledge/   # Project docs for AI context
├── docs/
│   └── CONCEPT.md                  # Game concept v0.3
├── game/                           # Cocos Creator project (created later)
├── old/                            # Previous files (framework setup)
├── CLAUDE.md
└── .gitignore
