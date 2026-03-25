# Project: SkyFi

## Language
- Communicate with user, plans, plan-mode: **Russian always, no exceptions**
- Tech docs (code, comments, CLAUDE.md, skills, context files): English
- AI prompts: English
- User-facing docs (README): Russian

## Backlog
work/backlog/

## Project Overview
SkyFi — Space Logistics RPG for Yandex Games (desktop + mobile).
Stack: Cocos Creator 3.x, TypeScript, 2D.
See full concept: docs/CONCEPT.md

## Temp Folder
- `Temp/` — папка для обмена файлами со Claude. Пользователь кладёт туда скриншоты, файлы, изображения которые хочет показать.
- При получении задачи — всегда проверяй есть ли файлы в `Temp/` которые могут быть релевантны.
- Содержимое `Temp/` не коммитится в git (в .gitignore).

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

## Cocos Creator Instructions
- ALWAYS write Cocos Editor instructions in maximum detail, step by step, as if explaining to a complete beginner.
- Include: exact menu paths, button names, panel names, field names, property names.
- Include hints like "you will see a panel on the right called Inspector".
- Never assume the user knows where something is in Cocos Editor.
- This applies to ALL Cocos-related tasks without exception, even if the user doesn't ask.
- Project uses Cocos Creator **3.8.8** — always verify API/UI against this exact version before writing instructions.

## Software Versions — Always Check
- Before writing any tool/framework/engine instructions — verify against the actual version used in the project.
- Project versions: Cocos Creator 3.8.8, TypeScript, Jest, ESLint (see package.json / architecture.md).
- If unsure about a version-specific UI or API — search docs for that exact version, never guess.

