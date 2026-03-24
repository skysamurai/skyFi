---
name: Deployment and Operations
description: Deployment platform, environments, CI/CD pipeline, monitoring, and operational procedures
type: reference
---

# Deployment Strategy

## Platform

### Primary: Yandex Games
- **Type:** Browser HTML5 game (web-mobile Cocos Creator build)
- **URL:** `https://yandex.ru/games/app/<app_id>` (assigned after moderation)
- **Deployment Method:** Manual upload via Yandex Games Developer Console (MVP); GitHub Actions automation planned
- **Build Output:** `game/build/web-mobile/` — ZIP archive uploaded to console

## Deployment Triggers

### Current (Manual)
1. Feature complete on `dev`, all tests pass
2. Bump version in Cocos Creator `project.json`
3. Export Web build from Cocos Creator (web-mobile)
4. Create ZIP from `build/web-mobile/`
5. Upload to Yandex Games Developer Console
6. Fill metadata, submit for moderation (24–72 h review)
7. Publish after approval

### Planned (GitHub Actions)
- Trigger: push tag `v*.*.*` to `main`
- Build Cocos Creator headlessly (Docker or hosted runner)
- Run test suite
- Create deployment archive
- Upload via Yandex Games API (if API available)

## Environments

| Environment | Purpose | SDK Mode | Storage |
|---|---|---|---|
| Local dev | Development, Cocos editor preview | Mock SDK | localStorage |
| Test build | Pre-submission validation | Yandex SDK test mode | Test account |
| Production | Live on Yandex Games | Full SDK | Yandex playerStorage |

## Environment Variables

Stored in `.env` (not committed — see `.env.example`):
- `YANDEX_APP_ID` — app ID from Developer Console (fill after app registration)
- `ANALYTICS_KEY` — Yandex Metrica tracking ID (future)
- `NODE_ENV` — `development` | `production`

## Build Configuration

Cocos Creator web-mobile export settings:
- `md5Cache: true` — cache busting for assets
- `encryptJs: true` — basic code obfuscation
- `orientation: landscape` — desktop + auto-rotate mobile

### Size Constraints (Yandex Games)
- Total package: ≤ 200 MB
- Initial load assets: ≤ 30 MB
- Mitigations: texture atlases, audio compression, lazy loading non-critical assets

## CI/CD Pipeline

### GitHub Actions (current)
- **On PR to dev:** TypeScript check + Jest tests
- **On merge to main:** Full build validation

### Secrets in GitHub Actions
- Store `YANDEX_APP_ID` and deploy credentials in GitHub repository secrets
- Never hardcode in source files

## Monitoring

### Yandex Games Built-in
- DAU/MAU, session length, retention
- Load times, crash reports
- Ad views, CTR, revenue
- Device types, browser versions

### Custom (Future)
- Gameplay events (delivery completions, event outcomes, station purchases)
- Economy metrics (average balance, IAP triggers)
- Client-side error logging

## Rollback

- Each submitted build archived as ZIP
- Rollback: re-upload previous approved build via Developer Console
- Save data: forward-compatible schema — old saves must load in new builds

## Platform Compliance Checklist

- [ ] `YaGames.init()` called before game start
- [ ] `features.LoadingAPI.ready()` called after assets loaded
- [ ] Rewarded ad frequency within platform limits
- [ ] No prohibited content
- [ ] Russian language support
- [ ] Build passes Yandex technical requirements (size, structure)
- [ ] Metadata complete (description, screenshots, categories, age rating)
