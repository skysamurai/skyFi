# Project: ya-game-SectorOfDeath

## Language
- Communicate with user, plans, plan-mode: Russian
- Tech docs (code, context, rules, CLAUDE.md, skills): English
- AI prompts: English
- User-facing docs (README): Russian

## Behavior
- No "Great question!", no filler, no water.
- NEVER use AskUserQuestion tool. Ask questions as plain text in chat instead.
- ALL deployments via GitHub CI/CD only. Direct server access (SSH, container restarts) only for emergency debugging of broken production.

## Task Planning
- Use TodoWrite for multi-step tasks (>1 step)
- When user asks for team/swarm of agents: use TeamCreate, not TaskCreate

## Security
- NEVER ask user to write secrets in chat
- Instead: provide instructions where to store them securely
  - Local: .env files, config files
  - CI/CD: GitHub Actions secrets
- ALWAYS ask before Deploy/push to main/production
- ALWAYS add secrets to .gitignore: .env, *.key, credentials.json, secrets/
- Be cautious with external actions (push, deploy, send messages, create PRs). Ask before acting externally when uncertain.

## Python Environment

This project uses automatic Python virtual environment management.

### How it works
1. Before any Python operation, .claude/scripts/check_venv_needed.py checks if venv is needed
2. If Python files or requirements.txt exist, venv is created automatically via .claude/scripts/setup_venv.sh
3. All Python commands run inside the venv

### Rules
- Venv is created automatically when Python dependencies are needed
- Never commit venv/ to git (it's in .gitignore)
- To manually recreate: python3 -m venv venv && source venv/bin/activate

### Manual venv activation (if needed)
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate  # Windows

### Installing new dependencies
source venv/bin/activate
pip install package-name
pip freeze > requirements.txt

## Important
- NEVER push venv/ to GitHub
- NEVER push node_modules/ to GitHub
- NEVER push .env files with secrets
- Only push source code and configuration files

## Commands
All Claude Code commands will:
1. Check if venv is needed via check_venv_needed.py
2. Create it automatically if required via setup_venv.sh
3. Use it for Python operations

## Project Structure
ya-game-SectorOfDeath/
├── .claude/
│   ├── settings.json
│   └── scripts/
│       ├── check_venv_needed.py
│       └── setup_venv.sh
├── skills/
│   └── python/
│       └── python-env-manager.md
├── CLAUDE.md
└── .gitignore
