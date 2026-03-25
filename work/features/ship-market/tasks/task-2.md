---
status: planned
depends_on: [1]
wave: 1
skills: [code-writing]
verify: bash
reviewers: [code-reviewer, test-reviewer]
---

# Task 2: ShipLotGenerator

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Создать `ShipLotGenerator` — чистый TS класс без Cocos импортов, отвечающий за генерацию рыночного лота из конфига корабля: случайное состояние, случайные повреждения по системам, расчёт цены. Полностью покрыть unit-тестами.

## What to do

1. Создать `game/assets/scripts/economy/ShipLotGenerator.ts` со статическим классом:

   ```typescript
   export class ShipLotGenerator {
     static generate(config: ShipConfig): ShipLot
     static pickCondition(): ShipCondition
     static generateDamage(condition: ShipCondition): ShipDamage
     static calculatePrice(config: ShipConfig, condition: ShipCondition, damage: ShipDamage): number
   }
   ```

   **`pickCondition()`** — вероятности: `new` 30%, `used` 50%, `incomplete` 20%.

   **`generateDamage(condition)`:**
   - `new` → все числовые поля = 1.0, все boolean = true
   - `incomplete` → числовые поля = 1.0, `autopilotUnit = false` в 70% случаев, остальные boolean = true, `engine/fuelSystem/cargoHold/armor` = 1.0
   - `used` → случайные значения:
     - `engine`: 0.10–0.90 (uniform)
     - `fuelSystem`: 0.10–0.90
     - `cargoHold`: 0.20–0.80
     - `armor`: 0.40–1.0
     - `asteroidShield`: false в 60% случаев
     - `weapons`: false в 50% случаев
     - `autopilotUnit`: false в 40% случаев

   **`calculatePrice(config, condition, damage)`:**
   - `new` → `config.basePrice`
   - `incomplete` → `config.basePrice × rand(0.65, 0.80)`
   - `used` → `config.basePrice × multiplier`, где `multiplier` = среднее всех числовых полей damage × `rand(0.85, 1.0)`, но не ниже 0.30

   **`generate(config)`** — вызывает `pickCondition()`, `generateDamage()`, `calculatePrice()`, возвращает `ShipLot`.

2. Создать `tests/unit/ShipLotGenerator.test.ts`.

## TDD Anchor

Написать тесты ДО реализации, убедиться что падают.

- `tests/unit/ShipLotGenerator.test.ts::pickCondition::returns valid condition` — результат входит в `['new', 'used', 'incomplete']`
- `tests/unit/ShipLotGenerator.test.ts::generateDamage::new ship has full stats` — все числовые поля = 1.0, все boolean = true
- `tests/unit/ShipLotGenerator.test.ts::generateDamage::used ship engine within range` — `engine` ∈ [0.10, 0.90]
- `tests/unit/ShipLotGenerator.test.ts::generateDamage::used ship cargoHold within range` — `cargoHold` ∈ [0.20, 0.80]
- `tests/unit/ShipLotGenerator.test.ts::generateDamage::used ship armor within range` — `armor` ∈ [0.40, 1.0]
- `tests/unit/ShipLotGenerator.test.ts::calculatePrice::new ship price equals basePrice` — condition='new' → price = basePrice
- `tests/unit/ShipLotGenerator.test.ts::calculatePrice::used ship price less than basePrice` — condition='used' → price < basePrice
- `tests/unit/ShipLotGenerator.test.ts::calculatePrice::incomplete ship price less than basePrice` — condition='incomplete' → price < basePrice
- `tests/unit/ShipLotGenerator.test.ts::calculatePrice::price never below 30% of basePrice` — price >= basePrice × 0.30
- `tests/unit/ShipLotGenerator.test.ts::generate::returns ShipLot with correct shape` — возвращает объект с `config`, `condition`, `damage`, `price`

## Acceptance Criteria

- [ ] `ShipLotGenerator.generate()` возвращает валидный `ShipLot`
- [ ] Для `condition='new'`: все damage поля максимальные, price = basePrice
- [ ] Для `condition='used'`: engine ∈ [0.10, 0.90], price < basePrice
- [ ] Цена никогда не ниже 30% от basePrice
- [ ] 10+ unit-тестов проходят
- [ ] `npm run typecheck` — нет ошибок
- [ ] Нет импортов из `cc` (чистый TypeScript)

## Context Files

- [tech-spec.md](../tech-spec.md) — ShipLotGenerator design, damage ranges, price multipliers
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — `ShipConfig`, `ShipLot`, `ShipDamage`, `ShipCondition`
- [task-1.md](./task-1.md) — типы из предыдущей задачи
- [GameMath.test.ts](../../../../tests/unit/GameMath.test.ts) — паттерн тестов
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm test -- --testPathPattern=ShipLotGenerator` — все тесты проходят
- Шаг 2: `npm run typecheck` — нет ошибок
- Шаг 3: `npm test` — существующие тесты не сломаны

## Details

**Files:**
- `game/assets/scripts/economy/ShipLotGenerator.ts` — новый файл
- `tests/unit/ShipLotGenerator.test.ts` — новый файл

**Dependencies:** Task 1 (`ShipConfig`, `ShipLot`, `ShipDamage`, `ShipCondition`).

**Implementation hints:**
- Для случайных чисел в диапазоне: `min + Math.random() * (max - min)`
- Для вероятностей: `Math.random() < probability`
- Inject `Math.random` через параметр если нужна детерминированность в тестах — либо мокировать через `jest.spyOn(Math, 'random')`

## Reviewers

- **code-reviewer** → `logs/working/task-2/code-reviewer-1.json`
- **test-reviewer** → `logs/working/task-2/test-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md
- [ ] Если отклонились от спека — описать отклонение и причину
