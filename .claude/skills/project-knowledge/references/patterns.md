---
name: Development Patterns and Workflows
description: Git workflow, testing practices, code patterns, and business rules
type: reference
---

# Development Patterns

## Git Workflow

### Branch Structure
- **main:** Production-ready code, deployed to Yandex Games
- **dev:** Integration branch for active development
- **feature/\*:** New gameplay systems or features (e.g., `feature/travel-scanner`)
- **hotfix/\*:** Critical production fixes
- **release/\*:** Version preparation and testing before Yandex submission

### Branch Decision Criteria
- **feature/\*:** Any new mechanic, UI screen, game system, or content addition
- **hotfix/\*:** Bugs breaking gameplay or platform SDK compliance in production
- **release/\*:** When preparing a build for Yandex Games submission
- **Direct commits to dev:** Minor config changes, documentation, typo fixes only

### Commit Guidelines
- **Format:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`)
- **Scope:** Include affected system (`feat(travel): add hibernation capsule`)
- **Language:** English commit messages

### Pull Request Process
1. Create branch from `dev`
2. Complete feature with tests
3. Open PR against `dev` — include description and testing steps
4. Squash merge after approval
5. Delete feature branch after merge

## Testing Requirements

### Per Branch
- **feature/\*:** Unit tests for new logic (economy calculations, route math, event outcomes)
- **hotfix/\*:** Regression test for the specific fix
- **release/\*:** Full integration testing including Yandex SDK mock

### Test Types
- **Unit Tests:** Economy formulas, fuel calculations, route distance, event probability
- **Integration Tests:** Scene transitions, save/load cycle, SDK wrapper
- **Manual Tests:** Visual polish, mobile touch input, ad flow

### Tools
- **Test Framework:** Jest
- **SDK Mocking:** Jest mocks for Yandex Games SDK
- **CI:** GitHub Actions on PR to dev and main

## Security Gates

### Pre-commit (husky + lint-staged)
- **gitleaks** — blocks secrets (install: `winget install gitleaks`)
- **ESLint** — runs on staged `.ts` files, auto-fix applied
- **TypeScript** — `tsc --noEmit`, blocks type errors

### Pre-push
- All unit tests pass (`npm test`)
- Cocos Creator build succeeds (manual step)

### Pre-push
- All unit tests pass
- Cocos Creator build succeeds

## Code Patterns

*Filled during development as patterns emerge.*

### Established Conventions
- **Classes:** PascalCase (`EconomyManager`, `TravelController`)
- **Methods/Variables:** camelCase (`calculateFuel`, `tractionSlots`)
- **Constants:** UPPER_SNAKE_CASE (`MAX_TRACTION_SLOTS`, `BASE_FUEL_CONSUMPTION`)
- **Interfaces:** PascalCase (`PlayerData`, `ShipState`, `PlanetConfig`)
- **One component per file**, colocated test files (`*.test.ts`)

## Business Rules

*Filled during development as specific values are tuned.*

### Known Core Rules
- Traction overflow (modules > slots) → ship cannot launch
- Each filled traction slot: speed −5%, fuel consumption +8%
- Hibernation skips travel time but skips all route events
- Planet access blocked without required module type on board
- Autopilot Pro uses Dijkstra for optimal route; basic autopilot shows fuel warning only
