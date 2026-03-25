---
status: planned
depends_on: [1, 2, 3]
wave: 2
skills: [code-writing]
verify: user
reviewers: [code-reviewer, test-reviewer]
---

# Task 5: CharacterCreationController + CharacterCreation.scene

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Создать экран создания персонажа: выбор пола, ввод имени с валидацией, подтверждение и переход в MainMenu. Работает в двух режимах: после онбординга (баланс из scene userData) и при частичном сохранении (баланс перегенерируется). Нет unit-тестов для Cocos-компонента — покрывается ручным тестированием.

## What to do

1. Создать `game/assets/scripts/ui/CharacterCreationController.ts` (extends Cocos `Component`) с методами: `onLoad`, `onGenderSelect`, `onNameChanged`, `updateConfirmState`, `onConfirmAttempt`, `onConfirm`.

2. Создать `game/assets/scenes/CharacterCreation.scene` в Cocos Editor с деревом нод и привязкой `@property`.


## Acceptance Criteria

- [ ] `npm run typecheck` без ошибок
- [ ] `npm run lint` без ошибок
- [ ] Вручную: Confirm неактивен без выбора пола
- [ ] Вручную: Confirm неактивен при имени < 2 символов
- [ ] Вручную: Confirm неактивен при имени из пробелов
- [ ] Вручную: 21-й символ в поле имени не принимается (EditBox `maxLength=20`)
- [ ] Вручную: вставка emoji → символы не появляются в поле
- [ ] Вручную: тап по области Confirm → подсказка "Выбери пол и введи имя (2–20 символов)"
- [ ] Вручную: выбор пола → силуэт меняется
- [ ] Вручную: валидный ввод → Confirm активен → нажатие → переход на MainMenu.scene
- [ ] Вручную: `BalanceLabel` показывает стартовый капитал

## Context Files

- [decisions.md](../decisions.md)
- [user-spec.md](../user-spec.md) — Character Creation screen, skip behavior, edge cases
- [tech-spec.md](../tech-spec.md) — Decision 4, CharacterCreationController design
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — `PlayerData`, `GenderType`, `ValidationResult`
- [NameValidator.ts](../../../../game/assets/scripts/utils/NameValidator.ts) — `validateName()`
- [SaveManager.ts](../../../../game/assets/scripts/managers/SaveManager.ts) — `savePlayerData()`
- [GameMath.ts](../../../../game/assets/scripts/utils/GameMath.ts) — `generateStartingBalance()`
- [project.md](../../../../.claude/skills/project-knowledge/references/project.md)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm run typecheck && npm run lint` — нет ошибок
- Шаг 2: Открыть CharacterCreation.scene в Cocos Preview
- Шаг 3: Тап Confirm без пола → кнопка не реагирует, подсказка появляется
- Шаг 4: Выбрать пол → силуэт меняется
- Шаг 5: Ввести 1 символ → Confirm неактивен; ввести 2 → активен
- Шаг 6: Вставить emoji → поле не меняется
- Шаг 7: Ввести 20 символов → принимаются; 21-й → не вводится
- Шаг 8: Нажать Confirm с валидными данными → переход на MainMenu.scene

## Details

**Files:**
- `game/assets/scripts/ui/CharacterCreationController.ts` — новый файл
- `game/assets/scenes/CharacterCreation.scene` — создаётся в Cocos Editor

**Dependencies:** Task 1 (Types, NameValidator), Task 2 (SaveManager), Task 3 (generateStartingBalance).

**Edge cases:**
- Если `director.getScene().userData.balance` === 0 или отсутствует → вызвать `generateStartingBalance()`
- При подтверждении: все поля `PlayerData` кроме `name`, `gender`, `balance` — пустые дефолты (null/0/[])

**Implementation hints:**
- Дерево нод: `Root` (CharacterCreationController) → `SilhouetteImage` (Sprite), `GenderMale` (Button), `GenderFemale` (Button), `NameInput` (EditBox, `maxLength=20`), `HintLabel` (Label, `active=false`), `ConfirmButton` (Button, `interactable=false`), `BalanceLabel` (Label)
- Emoji strip regex: `/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{1F300}-\u{1F9FF}]/gu`
- `onConfirmAttempt()` реализовать через прозрачный touch-area нод поверх кнопки — всегда активен; видимая кнопка — только визуальный индикатор
- Дефолты для `PlayerData`: `{ name, gender, balance, ship: null, cargo: [], modules: [], stations: [], reputation: {}, licenseLevel: 'none', stats: { totalFlights: 0, totalDistance: 0, totalEarned: 0, totalSpent: 0 } }`

## Reviewers

- **code-reviewer** → `logs/working/task-5/code-reviewer-1.json`
- **test-reviewer** → `logs/working/task-5/test-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md (Summary, ревью ссылки)
- [ ] Если отклонились от спека — описать отклонение и причину
- [ ] Обновить user-spec/tech-spec если что-то изменилось
