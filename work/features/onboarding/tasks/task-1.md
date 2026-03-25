---
status: planned
depends_on: []
wave: 1
skills: [code-writing]
verify: bash
reviewers: [code-reviewer, test-reviewer]
---

# Task 1: Types & NameValidator

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Расширить `Types.ts` новыми типами для онбординга и создать чистую утилиту валидации имени пилота. Это фундамент для всех последующих задач — SaveManager, CharacterCreationController и тесты зависят от этих типов.

## What to do

1. В `game/assets/scripts/utils/Types.ts` добавить:
   - К интерфейсу `PlayerData`: поля `name: string` и `gender: GenderType`
   - Тип `GenderType = 'male' | 'female'`
   - Интерфейс `ValidationResult` с полями `valid: boolean` и `reason?: 'empty' | 'too_short' | 'too_long' | 'invalid_chars'`
   - Интерфейс `OnboardingState` с полем `balance: number`
   - Интерфейс `OnboardingScreenConfig` с полями `bgPath: string` и `text: string`
   - Константы `BALANCE_MIN = 800_000` и `BALANCE_MAX = 2_000_000` рядом с существующими константами

2. Создать `game/assets/scripts/utils/NameValidator.ts` с единственной экспортируемой функцией `validateName(input: string): ValidationResult`. Логика: trim → проверка пустой строки → длина < 2 → длина > 20 → regex допустимых символов → `{ valid: true }`.

3. Создать `tests/unit/NameValidator.test.ts` с полным покрытием граничных случаев.

## TDD Anchor

Написать тесты ДО реализации `NameValidator.ts`. Убедиться что падают, затем написать реализацию.

- `tests/unit/NameValidator.test.ts::validateName::returns empty error` — пустая строка → `{ valid: false, reason: 'empty' }`
- `tests/unit/NameValidator.test.ts::validateName::trims and returns empty for space` — одиночный пробел → `{ valid: false, reason: 'empty' }`
- `tests/unit/NameValidator.test.ts::validateName::trims and returns empty for all spaces` — строка из пробелов → `{ valid: false, reason: 'empty' }`
- `tests/unit/NameValidator.test.ts::validateName::returns too_short for 1 char` — 1 символ → `{ valid: false, reason: 'too_short' }`
- `tests/unit/NameValidator.test.ts::validateName::accepts 2 chars` — 2 символа → `{ valid: true }`
- `tests/unit/NameValidator.test.ts::validateName::accepts 20 chars` — 20 символов → `{ valid: true }`
- `tests/unit/NameValidator.test.ts::validateName::returns too_long for 21 chars` — 21 символ → `{ valid: false, reason: 'too_long' }`
- `tests/unit/NameValidator.test.ts::validateName::accepts cyrillic` — кириллица → `{ valid: true }`
- `tests/unit/NameValidator.test.ts::validateName::accepts digits hyphen underscore` — цифры, дефис, underscore → `{ valid: true }`
- `tests/unit/NameValidator.test.ts::validateName::rejects emoji` — `'Pilot 🚀'` → `{ valid: false, reason: 'invalid_chars' }`
- `tests/unit/NameValidator.test.ts::validateName::rejects special chars` — `'!@#'` → `{ valid: false, reason: 'invalid_chars' }`
- `tests/unit/NameValidator.test.ts::validateName::trims before length check` — `'  ab  '` → `{ valid: true }` (trim → 2 символа)
- `tests/unit/NameValidator.test.ts::validateName::accepts mixed valid input` — `'Иван-5 X'` → `{ valid: true }`

## Acceptance Criteria

- [ ] `Types.ts` компилируется без ошибок (`npm run typecheck`)
- [ ] `PlayerData` содержит обязательные поля `name: string` и `gender: GenderType`
- [ ] `BALANCE_MIN` и `BALANCE_MAX` экспортируются из `Types.ts`
- [ ] `OnboardingScreenConfig` определён и экспортируется из `Types.ts`
- [ ] `NameValidator.validateName()` проходит все 13 тестов
- [ ] `npm test` проходит без ошибок (включая существующие тесты)
- [ ] `npm run lint` без ошибок на новых файлах

## Context Files

- [decisions.md](../decisions.md)
- [user-spec.md](../user-spec.md) — правила валидации имени, edge cases
- [tech-spec.md](../tech-spec.md) — Data Models и Decision 4
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — существующие интерфейсы и константы
- [GameMath.test.ts](../../../../tests/unit/GameMath.test.ts) — паттерн написания тестов
- [project.md](../../../../.claude/skills/project-knowledge/references/project.md)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm run typecheck` — нет ошибок TypeScript
- Шаг 2: `npm test -- --testPathPattern=NameValidator` — все тесты проходят
- Шаг 3: `npm test` — все существующие тесты не сломаны

## Details

**Files:**
- `game/assets/scripts/utils/Types.ts` — добавить типы и константы
- `game/assets/scripts/utils/NameValidator.ts` — новый файл, только pure функции, без Cocos импортов
- `tests/unit/NameValidator.test.ts` — новый файл, импорт через алиас `@scripts/utils/NameValidator`

**Dependencies:** нет внешних зависимостей; все из стандартной библиотеки TypeScript.

**Edge cases:**
- Длина проверяется после trim
- Имя только из дефисов/underscore (`'---'`) — допустимо по regex (в user-spec явно не запрещено)
- Граничные значения: 2 символа → valid, 20 символов → valid

**Implementation hints:**
- Regex для допустимых символов: `/^[a-zA-Zа-яА-ЯёЁ0-9\-_ ]+$/` — Latin, Cyrillic, цифры, дефис, underscore, пробел
- Import alias в тестах: `@scripts/utils/NameValidator` (настроен в `jest.config.js`)
- Паттерн тестов: `describe('validateName', () => { it('...', () => { ... }) })`

## Reviewers

- **code-reviewer** → `logs/working/task-1/code-reviewer-1.json`
- **test-reviewer** → `logs/working/task-1/test-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md (Summary, ревью ссылки)
- [ ] Если отклонились от спека — описать отклонение и причину
- [ ] Обновить user-spec/tech-spec если что-то изменилось
