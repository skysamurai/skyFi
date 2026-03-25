---
status: planned
depends_on: [1, 2]
wave: 1
skills: [code-writing]
verify: bash
reviewers: [code-reviewer, test-reviewer]
---

# Task 3: ShipMarket

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Создать `ShipMarket` — чистый TS класс без Cocos импортов. Отвечает за генерацию 3 лотов из пула 20 кораблей, проверку доступности, покупку (обновление PlayerData), стоимость хопа. Полностью покрыть unit-тестами.

## What to do

1. Создать `game/assets/scripts/economy/ShipMarket.ts` со статическим классом:

   ```typescript
   export class ShipMarket {
     static generateLots(allConfigs: ShipConfig[], balance: number): ShipLot[]
     static canAfford(lot: ShipLot, balance: number): boolean
     static purchase(lot: ShipLot, playerData: PlayerData): PlayerData
     static getHopCost(hopIndex: number): number
   }
   ```

   **`generateLots(allConfigs, balance)`:**
   - Перемешать `allConfigs` случайно (Fisher-Yates)
   - Взять первые 3 как основу лотов (без дубликатов по `id`)
   - Сгенерировать лот для каждого через `ShipLotGenerator.generate(config)`
   - Гарантировать: хотя бы 1 лот `canAfford(lot, balance) === true`
     - Если ни один не affordble — взять самый дешёвый из всех 20, сгенерировать как `condition='new'`, заменить им 3-й лот

   **`canAfford(lot, balance)`:** `balance >= lot.price`

   **`purchase(lot, playerData)`:**
   - `balance -= lot.price`
   - `ship` ← маппинг `ShipLot` → `ShipState`:
     - `id = lot.config.id`
     - `name = lot.config.name`
     - `fuelLevel = 0`
     - `tankVolume = lot.config.tankVolume`
     - `speed = Math.round(lot.config.speed * lot.damage.engine)`
     - `fuelConsumption = Math.round(lot.config.fuelConsumption / Math.max(lot.damage.fuelSystem, 0.01))`
     - `tractionSlots = lot.config.tractionSlots`
     - `usedSlots = 0`
     - `autopilot = (lot.config.autopilot && lot.damage.autopilotUnit) ? 'basic' : 'none'`
     - `hullIntegrity = Math.round(((lot.damage.engine + lot.damage.fuelSystem + lot.damage.cargoHold + lot.damage.armor) / 4) * 100)`
   - Вернуть новый объект `PlayerData` (не мутировать входной)

   **`getHopCost(hopIndex)`:**
   - `hopIndex === 0` → `0`
   - `hopIndex === 1` → `5_000`
   - `hopIndex >= 2` → `10_000`

2. Создать `tests/unit/ShipMarket.test.ts`.

## TDD Anchor

Написать тесты ДО реализации.

- `tests/unit/ShipMarket.test.ts::generateLots::returns exactly 3 lots` — длина массива = 3
- `tests/unit/ShipMarket.test.ts::generateLots::no duplicate ship ids` — все `lot.config.id` уникальны
- `tests/unit/ShipMarket.test.ts::generateLots::guarantees one affordable lot` — при balance=500000 хотя бы 1 лот с price<=500000
- `tests/unit/ShipMarket.test.ts::canAfford::returns true when balance >= price` — 1_000_000 >= 900_000 → true
- `tests/unit/ShipMarket.test.ts::canAfford::returns false when balance < price` — 500_000 < 900_000 → false
- `tests/unit/ShipMarket.test.ts::purchase::deducts price from balance` — balance уменьшается на lot.price
- `tests/unit/ShipMarket.test.ts::purchase::sets ship on playerData` — `playerData.ship !== null`
- `tests/unit/ShipMarket.test.ts::purchase::speed reflects engine damage` — speed = config.speed * damage.engine
- `tests/unit/ShipMarket.test.ts::purchase::does not mutate input playerData` — исходный объект не изменён
- `tests/unit/ShipMarket.test.ts::getHopCost::first hop is free` — `getHopCost(0)` → 0
- `tests/unit/ShipMarket.test.ts::getHopCost::second hop costs 5000` — `getHopCost(1)` → 5_000
- `tests/unit/ShipMarket.test.ts::getHopCost::third and beyond costs 10000` — `getHopCost(2)` → 10_000, `getHopCost(99)` → 10_000

## Acceptance Criteria

- [ ] `generateLots()` возвращает ровно 3 уникальных лота
- [ ] Всегда есть хотя бы 1 доступный лот
- [ ] `purchase()` не мутирует входной `PlayerData`
- [ ] `purchase()` правильно применяет `damage.engine` к скорости
- [ ] `getHopCost()` возвращает 0 / 5000 / 10000 корректно
- [ ] 12+ unit-тестов проходят
- [ ] `npm run typecheck` — нет ошибок
- [ ] Нет импортов из `cc`

## Context Files

- [tech-spec.md](../tech-spec.md) — ShipMarket design, purchase() mapping
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — `ShipLot`, `ShipState`, `PlayerData`, `MARKET_HOP_COSTS`
- [ShipLotGenerator.ts](../../../../game/assets/scripts/economy/ShipLotGenerator.ts) — используется внутри
- [SaveManager.ts](../../../../game/assets/scripts/managers/SaveManager.ts) — паттерн иммутабельности
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm test -- --testPathPattern=ShipMarket` — все тесты проходят
- Шаг 2: `npm run typecheck` — нет ошибок
- Шаг 3: `npm test` — все 40+ существующих тестов не сломаны

## Details

**Files:**
- `game/assets/scripts/economy/ShipMarket.ts` — новый файл
- `tests/unit/ShipMarket.test.ts` — новый файл

**Dependencies:** Task 1 (Types), Task 2 (ShipLotGenerator).

**Implementation hints:**
- Fisher-Yates shuffle: `for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }`
- Для guarantee affordable: отсортировать все 20 по basePrice, взять самый дешёвый, применить `condition='new'` через `ShipLotGenerator.generate()` но переопределить condition и recalculate price
- `purchase()` → spread operator для иммутабельности: `return { ...playerData, balance: ..., ship: ... }`

## Reviewers

- **code-reviewer** → `logs/working/task-3/code-reviewer-1.json`
- **test-reviewer** → `logs/working/task-3/test-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md
- [ ] Если отклонились от спека — описать отклонение и причину
