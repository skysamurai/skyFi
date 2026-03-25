---
status: planned
depends_on: []
wave: 1
skills: [code-writing]
verify: bash
reviewers: [code-reviewer, test-reviewer]
---

# Task 2: SaveManager

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Создать `SaveManager` — plain TypeScript синглтон (без Cocos зависимостей) для чтения и записи `PlayerData` в localStorage. Принимает инжектируемый `storage: Storage` для тестируемости. Это единственный источник истины о состоянии сохранения — от него зависят BootController и CharacterCreationController.

## What to do

1. Создать `game/assets/scripts/managers/SaveManager.ts`:
   - Приватный конструктор, принимающий `storage: Storage = localStorage`
   - Статический `getInstance(): SaveManager` (lazy singleton)
   - Приватная константа `STORAGE_KEY = 'skyfi_player'`
   - Методы: `hasPlayerData()`, `hasPartialPlayerData()`, `savePlayerData()`, `loadPlayerData()`, `clearPlayerData()`

2. Создать `tests/unit/SaveManager.test.ts` с полным покрытием через мок `storage`.

## TDD Anchor

Написать тесты ДО реализации. Убедиться что падают, затем реализовать.

- `tests/unit/SaveManager.test.ts::loadPlayerData::returns null when no key` — нет ключа → null
- `tests/unit/SaveManager.test.ts::savePlayerData::roundtrip preserves all fields` — save+load возвращает те же данные
- `tests/unit/SaveManager.test.ts::loadPlayerData::returns null on corrupted JSON` — битый JSON → null
- `tests/unit/SaveManager.test.ts::hasPlayerData::returns false when no key` — нет ключа → false
- `tests/unit/SaveManager.test.ts::hasPlayerData::returns false for partial data` — данные без name → false
- `tests/unit/SaveManager.test.ts::hasPlayerData::returns true for valid data` — name и gender есть → true
- `tests/unit/SaveManager.test.ts::hasPartialPlayerData::returns true when name missing` — нет name, gender есть → true
- `tests/unit/SaveManager.test.ts::hasPartialPlayerData::returns false for complete data` — полные данные → false
- `tests/unit/SaveManager.test.ts::savePlayerData::does not throw on storage failure` — mock бросает на setItem → нет исключения

## Acceptance Criteria

- [ ] `SaveManager` не содержит `import ... from 'cc'`
- [ ] `getInstance()` возвращает один экземпляр при повторных вызовах
- [ ] `savePlayerData` не бросает исключение при ошибке записи
- [ ] `loadPlayerData` возвращает `null` при отсутствии ключа, повреждённом JSON или ошибке доступа
- [ ] `hasPlayerData` возвращает `true` только если `name` и `gender` — оба truthy
- [ ] `hasPartialPlayerData` возвращает `true` если данные есть, но `name` или `gender` отсутствует
- [ ] Все 9 тестов проходят (`npm test`)
- [ ] `npm run typecheck` без ошибок

## Context Files

- [decisions.md](../decisions.md)
- [user-spec.md](../user-spec.md) — edge cases (SaveManager read failure, partial save)
- [tech-spec.md](../tech-spec.md) — Decision 2, раздел Architecture (SaveManager)
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — интерфейс `PlayerData`
- [GameMath.test.ts](../../../../tests/unit/GameMath.test.ts) — паттерн тестов
- [project.md](../../../../.claude/skills/project-knowledge/references/project.md)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm test -- --testPathPattern=SaveManager` — все 9 тестов проходят
- Шаг 2: `npm run typecheck` — нет ошибок
- Шаг 3: `npm test` — существующие тесты не сломаны

## Details

**Files:**
- `game/assets/scripts/managers/SaveManager.ts` — новый файл, **без `import ... from 'cc'`**
- `tests/unit/SaveManager.test.ts` — новый файл, импорт через `@scripts/managers/SaveManager`

**Dependencies:** только `PlayerData` из `@scripts/utils/Types`.

**Edge cases:**
- `hasPlayerData` — любое исключение при чтении → `false` (не бросает)
- `hasPartialPlayerData` — если ключ вообще отсутствует → `false` (не `true`)
- `savePlayerData` — исключение при `setItem` → `console.warn`, нет throw

**Implementation hints:**
- Мок storage для тестов: объект с `getItem`, `setItem`, `removeItem` и внутренним `store: Record<string, string>`
- Сброс синглтона между тестами: `(SaveManager as any)['_instance'] = null` в `beforeEach`
- Передавать мок через конструктор: `new (SaveManager as any)(mockStorage)`

## Reviewers

- **code-reviewer** → `logs/working/task-2/code-reviewer-1.json`
- **test-reviewer** → `logs/working/task-2/test-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md (Summary, ревью ссылки)
- [ ] Если отклонились от спека — описать отклонение и причину
- [ ] Обновить user-spec/tech-spec если что-то изменилось
