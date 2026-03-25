---
status: planned
depends_on: []
wave: 1
skills: [code-writing]
verify: bash
reviewers: [code-reviewer]
---

# Task 1: Types & ships.json

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Расширить `Types.ts` новыми типами для Ship Market и создать `ships.json` с пулом 20 кораблей. Это фундамент для Task 2 (ShipLotGenerator) и Task 3 (ShipMarket) — оба зависят от этих типов и данных.

## What to do

1. В `game/assets/scripts/utils/Types.ts`:
   - Добавить тип `ShipClass = 'scavenger' | 'courier' | 'trader' | 'veteran' | 'flagship'`
   - Добавить тип `ShipCondition = 'new' | 'used' | 'incomplete'`
   - Добавить интерфейс `ShipDamage` с полями: `engine: number`, `fuelSystem: number`, `cargoHold: number`, `asteroidShield: boolean`, `weapons: boolean`, `autopilotUnit: boolean`, `armor: number`
   - Добавить интерфейс `ShipLot` с полями: `config: ShipConfig`, `condition: ShipCondition`, `damage: ShipDamage`, `price: number`
   - Заменить существующий `ShipConfig` расширенной версией: добавить `shipClass: ShipClass`, `basePrice: number`, `armor: number`, `cargoSlots: number`, `hasAsteroidShield: boolean`, `hasWeapons: boolean`. Переименовать существующее поле `price` → `basePrice`.
   - Добавить константу `MARKET_HOP_COSTS = [0, 5_000, 10_000] as const`
   - Добавить константы `SHIP_PRICE_MIN = 500_000` и `SHIP_PRICE_MAX = 10_000_000`

2. Создать `game/assets/resources/configs/ships.json` — массив из 20 объектов `ShipConfig`.

   5 классов × 4 варианта. Диапазоны `basePrice`:
   - scavenger: 500К–1М
   - courier: 1М–2М
   - trader: 2М–4М
   - veteran: 4М–7М
   - flagship: 7М–10М

   Примеры кораблей на каждый класс:
   - scavenger: "Ржавый Дрейф", "Старый Жук", "Железный Хлам", "Дырявый Ковш"
   - courier: "Быстрый Фокс", "Звёздный Вестник", "Ночной Бегун", "Серебряная Стрела"
   - trader: "Грузовик Судьбы", "Широкий Трюм", "Торговый Принц", "Космический Купец"
   - veteran: "Бывалый Скиталец", "Стальной Ветеран", "Боевой Странник", "Опытный Пилот"
   - flagship: "Звёздный Флагман", "Космический Владыка", "Титан Пространства", "Великий Адмирал"

   Характеристики должны расти пропорционально классу (скорость, бак, тяга, броня, груз).

3. Убедиться что `npm run typecheck` не выдаёт ошибок после изменений в Types.ts.

## TDD Anchor

Типы не требуют unit-тестов. Проверка — typecheck.

## Acceptance Criteria

- [ ] `ShipClass`, `ShipCondition`, `ShipDamage`, `ShipLot` определены и экспортируются из `Types.ts`
- [ ] `ShipConfig` содержит все новые поля (`shipClass`, `basePrice`, `armor`, `cargoSlots`, `hasAsteroidShield`, `hasWeapons`)
- [ ] `MARKET_HOP_COSTS` экспортируется как `readonly` кортеж
- [ ] `ships.json` содержит ровно 20 объектов
- [ ] Каждый объект в `ships.json` соответствует расширенному интерфейсу `ShipConfig`
- [ ] `npm run typecheck` — нет ошибок (включая существующие файлы, которые используют `ShipConfig`)
- [ ] `npm run lint` — нет ошибок

## Context Files

- [user-spec.md](../user-spec.md) — классы кораблей, диапазоны цен, характеристики
- [tech-spec.md](../tech-spec.md) — Data Structures, ships.json structure
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — существующие интерфейсы (ShipConfig, ShipState, PlayerData)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)

## Verification Steps

- Шаг 1: `npm run typecheck` — нет ошибок
- Шаг 2: `npm run lint` — нет ошибок
- Шаг 3: Проверить что `ships.json` содержит 20 записей: `node -e "const s=require('./game/assets/resources/configs/ships.json'); console.log(s.length)"`

## Details

**Files:**
- `game/assets/scripts/utils/Types.ts` — добавить типы, расширить `ShipConfig`
- `game/assets/resources/configs/ships.json` — новый файл

**Dependencies:** нет.

**Важно:** `CharacterCreationController.ts` не использует `ShipConfig` напрямую — ломаться не должен. Проверить typecheck перед коммитом.

## Reviewers

- **code-reviewer** → `logs/working/task-1/code-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md
- [ ] Если отклонились от спека — описать отклонение и причину
