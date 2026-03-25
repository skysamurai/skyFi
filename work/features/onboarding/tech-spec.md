---
created: 2026-03-25
status: draft
branch: feature/onboarding
size: M
---

# Tech Spec: Onboarding & Character Creation

## Solution

Two new scenes — `Onboarding.scene` (4-screen visual novel) and `CharacterCreation.scene` (gender + name form) — inserted into the existing Boot flow. `BootController` detects first launch via `SaveManager` and routes accordingly. All onboarding state is held in memory; only the final confirm writes to localStorage. No new external packages required.

---

## Architecture

### What we're building/modifying

- **`BootController`** (new) — Cocos Component on Boot.scene; reads `SaveManager` and routes to Onboarding, CharacterCreation, or MainMenu
- **`OnboardingManager`** (new) — Cocos Component on Onboarding.scene; drives 4-screen visual novel, typewriter text, skip logic, balance roll
- **`CharacterCreationController`** (new) — Cocos Component on CharacterCreation.scene; gender selector, name input with validation, confirm flow
- **`SaveManager`** (new) — plain TypeScript singleton (no Cocos dependency); wraps localStorage with typed save/load; injectable storage for tests
- **`NameValidator`** (new) — pure utility function; no Cocos dependency; validates pilot name against all rules from user-spec
- **`Types.ts`** (modified) — adds `name`, `gender` to `PlayerData`; adds `GenderType`, `ValidationResult`, `OnboardingState`; adds `BALANCE_MIN`, `BALANCE_MAX` constants
- **`GameMath.ts`** (modified) — adds `generateStartingBalance()` using `BALANCE_MIN`/`BALANCE_MAX` from Types
- **`Onboarding.scene`** (new) — Cocos scene asset; node tree wired to OnboardingManager
- **`CharacterCreation.scene`** (new) — Cocos scene asset; node tree wired to CharacterCreationController

### How it works

On every launch Boot.scene loads first. BootController calls `SaveManager.hasPlayerData()`. If a valid save exists (name + gender present), it loads `MainMenu.scene`. If a partial save exists (name or gender missing — crash mid-creation), it loads `CharacterCreation.scene` with `balance: 0` in scene userData. Otherwise it loads `Onboarding.scene`.

Inside Onboarding.scene, OnboardingManager progresses through 4 screens by showing/hiding node groups (no scene reloads). On Screen 3 entry, `generateStartingBalance()` is called once and stored on the component instance as `_rolledBalance`. Skip at any point also ensures balance is rolled before transition. The balance is forwarded to CharacterCreation.scene via Cocos scene userData (`director.loadScene('CharacterCreation', null, { balance })`).

CharacterCreationController reads userData on `onLoad`. If balance is 0 or absent (partial-save path), it re-rolls. On Confirm, it constructs a complete `PlayerData` with stub values for all non-onboarding fields, calls `SaveManager.savePlayerData()`, then loads `MainMenu.scene`.

---

## Decisions

### Decision 1: 4 screens inside one scene vs 4 separate scenes

**Decision:** All 4 onboarding screens live inside a single `Onboarding.scene`, switching via node show/hide.

**Rationale:** Scene loads in Cocos have a noticeable pause (asset loading, initialization). 4 rapid transitions would break the visual novel feel and are expensive on mobile. Keeping everything in one scene also simplifies the typewriter coroutine lifecycle and the `_rolledBalance` state.

**Alternatives considered:** Separate scene per screen — rejected due to load cost and state serialization complexity.

### Decision 2: SaveManager as plain TypeScript singleton, not Cocos Component

**Decision:** `SaveManager` does not extend `Component` and has no Cocos imports.

**Rationale:** Keeps SaveManager unit-testable with Jest without a Cocos environment. Accepts an optional `storage: Storage` constructor argument for mock injection. Can be called from any BootController, component, or future system without scene dependency.

**Alternatives considered:** Cocos singleton via `game.addPersistRootNode` — rejected because it cannot be instantiated in a Jest environment.

### Decision 3: Balance held in memory on component, not in a global singleton

**Decision:** `_rolledBalance` lives as a private field on `OnboardingManager`, forwarded via Cocos scene userData.

**Rationale:** Avoids global state pollution. The balance is ephemeral — it only matters from Screen 3 to the Confirm tap. If the player force-quits mid-onboarding, re-rolling on restart is the correct behavior per user-spec.

**Alternatives considered:** Store in a static property or a global GameManager — rejected because it creates cross-scene coupling for a value that is intentionally transient.

### Decision 4: NameValidator as standalone pure function

**Decision:** `NameValidator.validateName()` is a pure function with no Cocos dependency.

**Rationale:** Enables full unit test coverage of all 14+ edge cases without a Cocos environment. Reusable in future settings screens if name editing is added.

**Alternatives considered:** Inline validation in CharacterCreationController — rejected because it cannot be unit-tested without a running Cocos instance.

---

## Data Models

`PlayerData` in `game/assets/scripts/utils/Types.ts` gains two new fields: `name` (string, trimmed pilot name) and `gender` (GenderType union: `'male' | 'female'`). These join the existing `balance`, `ship`, `cargo`, and other fields already on the interface.

Three new types are added to Types.ts. `GenderType` is a string union consistent with existing union types in the file (`LicenseLevel`, autopilot). `ValidationResult` is an interface with a `valid` boolean and an optional `reason` field (`'empty' | 'too_short' | 'too_long' | 'invalid_chars'`) used by CharacterCreationController to decide whether to show the inline hint. `OnboardingState` is a minimal interface with a single `balance: number` field, used as Cocos scene userData payload.

Two constants are added to the existing constants block in Types.ts: `BALANCE_MIN = 800_000` and `BALANCE_MAX = 2_000_000`, imported by `GameMath.ts` and test files to avoid magic numbers.

---

## Dependencies

### New packages

None. All functionality is implemented with Cocos Creator built-ins and existing project tooling.

### Using existing (from project)

- `game/assets/scripts/utils/Types.ts` — extended with new types and constants
- `game/assets/scripts/utils/GameMath.ts` — extended with `generateStartingBalance()`
- `game/assets/scenes/Boot.scene` — existing scene, BootController attached in editor
- Cocos `director`, `Component`, `Label`, `Sprite`, `Button`, `EditBox` — from `cc` (Cocos built-in)

---

## Testing Strategy

**Feature size:** M

### Unit tests

- `NameValidator`: all 14+ edge cases — empty, single space, all-spaces, 1 char, 2 chars (valid boundary), 20 chars (valid boundary), 21 chars, Latin, Cyrillic, digits, hyphen, underscore, internal space, emoji, special chars
- `SaveManager`: save/load roundtrip, null on missing key, null on corrupted JSON, `hasPlayerData` false on partial data, `hasPartialPlayerData` true when name absent, no-throw on write failure (mock that throws on `setItem`)
- `GameMath.generateStartingBalance`: 1000-run range check, integer check
- `OnboardingManager._ensureBalance` logic: not rolled before Screen 3, rolled at Screen 3, rolled on Skip before Screen 3, not re-rolled on Skip after Screen 3 (pure logic extracted into testable helper, Cocos APIs mocked)

### Integration tests

None — the flow is isolated. The only cross-component interaction (SaveManager ↔ BootController) is covered by SaveManager unit tests plus manual Boot routing verification.

### E2E tests

None — no headless Cocos Creator runner available in CI. Covered by manual checklist.

---

## Agent Verification Plan

**Source:** user-spec "Как проверить" section.

### Verification approach

All scene-level behavior verified manually by the developer using the checklist below. Automated checks are limited to unit tests run via `npm test`.

### Per-task verification

| Task | Verify | What to check |
|---|---|---|
| 1: Types & NameValidator | bash — `npm test` | All NameValidator tests pass; Types.ts compiles without errors |
| 2: SaveManager | bash — `npm test` | All SaveManager tests pass |
| 3: generateStartingBalance | bash — `npm test` | 1000-run range test passes; integer test passes |
| 4: OnboardingManager | bash — `npm test` | `_ensureBalance` logic tests pass; manual: 4 screens display in order |
| 5: CharacterCreation | user — manual checklist | Gender selector, name validation, hint, Confirm, MainMenu transition |
| 6: BootController | user — manual checklist | First launch → Onboarding; second launch → MainMenu; partial save → CharacterCreation |

### Tools required

bash (`npm test`) — for automated unit tests. No Playwright, Telegram MCP, or curl required (no server or API endpoints in this feature).

---

## Risks

| Risk | Mitigation |
|---|---|
| Cocos EditBox emoji blocking unreliable across browsers | Test on Chrome, Firefox, mobile Safari; fall back to `onTextChanged` strip if `maxLength` alone insufficient |
| `director.getScene().userData` not available in `onLoad` on some Cocos versions | Verify against Cocos 3.8 docs; fallback: pass balance via a static property on a thin transfer object |
| Placeholder art delays scene layout testing | Use colored `Sprite` nodes with `SpriteFrame` set to blank white + `Color` property per screen — no external asset needed |

---

## Acceptance Criteria

Technical criteria (supplement user-spec AC):

- [ ] All unit tests pass (`npm test`): NameValidator, SaveManager, GameMath
- [ ] No TypeScript errors (`npm run typecheck`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] `PlayerData` interface compiles with `name` and `gender` fields required
- [ ] `SaveManager` injectable storage confirmed by passing mock in tests
- [ ] `generateStartingBalance()` returns integer in [800 000, 2 000 000] — verified by 1000-run test
- [ ] No existing tests regressed

---

## Implementation Tasks

### Wave 1 (независимые)

#### Task 1: Types & NameValidator
- **Description:** Add `name`, `gender`, `GenderType`, `ValidationResult`, `OnboardingState`, `BALANCE_MIN`, `BALANCE_MAX` to Types.ts. Create `NameValidator.ts` with `validateName(input): ValidationResult`. Write unit tests covering all 14+ edge cases.
- **Skill:** code-writing
- **Reviewers:** code-reviewer, test-reviewer
- **Verify:** bash — `npm test` (NameValidator suite passes)
- **Files to modify:** `game/assets/scripts/utils/Types.ts`, new `game/assets/scripts/utils/NameValidator.ts`, new `tests/unit/NameValidator.test.ts`
- **Files to read:** `game/assets/scripts/utils/Types.ts`, `tests/unit/GameMath.test.ts`

#### Task 2: SaveManager
- **Description:** Create `SaveManager` singleton with injectable `storage: Storage`. Methods: `hasPlayerData`, `hasPartialPlayerData`, `savePlayerData`, `loadPlayerData`, `clearPlayerData`. Storage key: `'skyfi_player'`.
- **Skill:** code-writing
- **Reviewers:** code-reviewer, test-reviewer
- **Verify:** bash — `npm test` (SaveManager suite passes)
- **Files to modify:** new `game/assets/scripts/managers/SaveManager.ts`, new `tests/unit/SaveManager.test.ts`
- **Files to read:** `game/assets/scripts/utils/Types.ts`, `tests/unit/GameMath.test.ts`

#### Task 3: generateStartingBalance
- **Description:** Add `generateStartingBalance(): number` to `GameMath.ts` using `BALANCE_MIN`/`BALANCE_MAX` from Types.ts. Extend `GameMath.test.ts` with 1000-run range check and integer check.
- **Skill:** code-writing
- **Reviewers:** code-reviewer, test-reviewer
- **Verify:** bash — `npm test` (new GameMath tests pass)
- **Files to modify:** `game/assets/scripts/utils/GameMath.ts`, `tests/unit/GameMath.test.ts`
- **Files to read:** `game/assets/scripts/utils/Types.ts`

### Wave 2 (зависит от Wave 1)

#### Task 4: OnboardingManager + Onboarding.scene
- **Description:** Create `OnboardingManager` Cocos Component with 4-screen progression, typewriter effect, skip logic, and `_ensureBalance()` helper. Create `Onboarding.scene` in Cocos editor with node tree (Background, TextLabel, SkipButton, AdvanceButton, BalanceLabel). Wire editor properties. Unit-test `_ensureBalance()` logic in isolation.
- **Skill:** code-writing
- **Reviewers:** code-reviewer, test-reviewer
- **Verify:** bash — `npm test` + user — open in Cocos Preview, verify 4 screens, typewriter, skip
- **Files to modify:** new `game/assets/scripts/managers/OnboardingManager.ts`, new `tests/unit/OnboardingManager.test.ts`, new `game/assets/scenes/Onboarding.scene`
- **Files to read:** `game/assets/scripts/utils/Types.ts`, `game/assets/scripts/utils/GameMath.ts`, `game/assets/scripts/managers/SaveManager.ts`

#### Task 5: CharacterCreationController + CharacterCreation.scene
- **Description:** Create `CharacterCreationController` Cocos Component: reads scene userData for balance (re-rolls if absent), gender selector with silhouette swap, name input with emoji blocking and NameValidator integration, `updateConfirmState()`, hint on disabled confirm tap, saves PlayerData and loads MainMenu.scene on confirm. Create `CharacterCreation.scene` in Cocos editor.
- **Skill:** code-writing
- **Reviewers:** code-reviewer, test-reviewer
- **Verify:** user — manual checklist (gender, name validation, hint, confirm → MainMenu)
- **Files to modify:** new `game/assets/scripts/ui/CharacterCreationController.ts`, new `game/assets/scenes/CharacterCreation.scene`
- **Files to read:** `game/assets/scripts/utils/NameValidator.ts`, `game/assets/scripts/managers/SaveManager.ts`, `game/assets/scripts/utils/Types.ts`, `game/assets/scripts/utils/GameMath.ts`

#### Task 6: BootController
- **Description:** Create `BootController` Cocos Component for Boot.scene. `start()` calls SaveManager and routes: `hasPlayerData` → MainMenu, `hasPartialPlayerData` → CharacterCreation (balance: 0), else → Onboarding. Wire to Boot.scene in Cocos editor.
- **Skill:** code-writing
- **Reviewers:** code-reviewer
- **Verify:** user — first launch → Onboarding; second launch → MainMenu; partial save → CharacterCreation
- **Files to modify:** new `game/assets/scripts/managers/BootController.ts`
- **Files to read:** `game/assets/scripts/managers/SaveManager.ts`, `game/assets/scripts/utils/Types.ts`

### Final Wave

#### Task 7: Pre-deploy QA
- **Description:** Run all tests, verify all acceptance criteria from user-spec and tech-spec against manual checklist
- **Skill:** pre-deploy-qa
- **Reviewers:** none
