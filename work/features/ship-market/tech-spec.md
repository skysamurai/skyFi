---
created: 2026-03-25
status: draft
feature: ship-market
user-spec: work/features/ship-market/user-spec.md
---

# Tech Spec: Ship Market

## Overview

Ship Market screen: generates 3 random lots from a pool of 20 ships, each with randomised condition and damage. Player browses lots, taps for details, buys, and proceeds to Module Screen. Market hops replace the current 3 lots (free once, then paid).

---

## Architecture Decisions

### ShipMarket — plain TypeScript class (no Cocos)
All business logic (lot generation, pricing, purchase) lives in a pure TS class with zero Cocos imports. This keeps it fully unit-testable and reusable.

### ShipLotGenerator — separate class
Lot generation (damage, price multiplier) is isolated so it can be tested independently and later extended (e.g. seasonal events modifying drop rates).

### MarketSessionData — static transfer object
Like `SceneData`, `MarketSessionData` holds the current lots and hop count across scene transitions. Cleared after purchase.

### ShipDetail — second panel in same scene
ShipMarket.scene has two panels: `MarketListPanel` (default) and `ShipDetailPanel`. Controller swaps visibility — no extra scene load, faster UX.

### After purchase → MainMenu (stub)
Module Screen (Feature #3) does not exist yet. After purchase, transition to `MainMenu`. Will be rerouted to `ModuleScreen` in Feature #3.

---

## Data Structures

### Types.ts additions

```typescript
// Ship class grouping
export type ShipClass = 'scavenger' | 'courier' | 'trader' | 'veteran' | 'flagship';

// Ship condition on the market lot
export type ShipCondition = 'new' | 'used' | 'incomplete';

// Per-system damage (all values 0.0–1.0, where 1.0 = fully functional)
export interface ShipDamage {
  engine: number;          // affects speed
  fuelSystem: number;      // affects fuel consumption (inverse: 0.1 = +900% consumption)
  cargoHold: number;       // cargo capacity fraction + cargo loss probability
  asteroidShield: boolean; // present or not
  weapons: boolean;        // present or not
  autopilotUnit: boolean;  // present or not (for 'incomplete')
  armor: number;           // armor fraction
}

// A market lot = ship config + condition + current damage + price
export interface ShipLot {
  config: ShipConfig;
  condition: ShipCondition;
  damage: ShipDamage;
  price: number;
}

// ShipConfig — extended (replaces existing)
export interface ShipConfig {
  id: string;
  name: string;
  shipClass: ShipClass;
  basePrice: number;       // price when new
  speed: number;           // units/s
  tankVolume: number;      // fuel units
  fuelConsumption: number; // units per 1000 distance
  tractionSlots: number;   // module slots
  autopilot: boolean;      // built-in autopilot
  armor: number;           // 1–5
  cargoSlots: number;      // cargo items
  hasAsteroidShield: boolean;
  hasWeapons: boolean;
}

// Session data for market screen
export const MARKET_HOP_COSTS = [0, 5_000, 10_000] as const;
// index 0 = first hop (free), index 1 = second, index 2+ = 10_000
```

### ships.json structure

```json
[
  {
    "id": "scavenger_01",
    "name": "Ржавый Дрейф",
    "shipClass": "scavenger",
    "basePrice": 500000,
    "speed": 20,
    "tankVolume": 80,
    "fuelConsumption": 12,
    "tractionSlots": 2,
    "autopilot": false,
    "armor": 1,
    "cargoSlots": 4,
    "hasAsteroidShield": false,
    "hasWeapons": false
  }
  // ... 19 more
]
```

---

## Implementation

### `game/assets/resources/configs/ships.json`

20 ships, 5 classes × 4 variants. Price range:

| Class | basePrice range |
|---|---|
| scavenger | 500К–1М |
| courier | 1М–2М |
| trader | 2М–4М |
| veteran | 4М–7М |
| flagship | 7М–10М |

Within each class, 4 variants differ in name, exact stats, and minor trade-offs (e.g. faster but smaller tank, or slower but more cargo slots).

---

### `game/assets/scripts/economy/ShipLotGenerator.ts`

```typescript
export class ShipLotGenerator {
  /** Generate one market lot from a ship config */
  static generate(config: ShipConfig): ShipLot

  /** Pick condition randomly: new 30%, used 50%, incomplete 20% */
  static pickCondition(): ShipCondition

  /** Generate damage state for a used ship (random per-system) */
  static generateDamage(condition: ShipCondition): ShipDamage

  /** Calculate market price from condition + damage */
  static calculatePrice(config: ShipConfig, condition: ShipCondition, damage: ShipDamage): number
}
```

**Damage ranges (used condition):**
- `engine`: 0.10–0.90 (uniform)
- `fuelSystem`: 0.10–0.90
- `cargoHold`: 0.20–0.80
- `asteroidShield`: false with 60% probability
- `weapons`: false with 50% probability
- `armor`: 0.40–1.0

**Price multipliers:**
- `new`: 1.0×
- `incomplete`: 0.65–0.80× (random)
- `used`: 0.30–0.70× based on average damage severity

---

### `game/assets/scripts/economy/ShipMarket.ts`

```typescript
export class ShipMarket {
  /**
   * Generate 3 lots from the pool of 20.
   * Guaranteed: at least 1 lot affordable with given balance.
   * No duplicates in same draw.
   */
  static generateLots(allConfigs: ShipConfig[], balance: number): ShipLot[]

  /** Returns true if player balance >= lot price */
  static canAfford(lot: ShipLot, balance: number): boolean

  /** Apply purchase: deduct price, set ship on playerData */
  static purchase(lot: ShipLot, playerData: PlayerData): PlayerData

  /** Cost of Nth hop (0-indexed). 0 → free, 1 → 5000, 2+ → 10000 */
  static getHopCost(hopIndex: number): number
}
```

**`purchase()` maps ShipLot → ShipState:**
- `speed` = `config.speed × damage.engine`
- `fuelConsumption` = `config.fuelConsumption / damage.fuelSystem`
- `tractionSlots` = `config.tractionSlots`
- `hullIntegrity` = average of all numeric damage fields
- `fuelLevel` = 0 (player must refuel before launch)
- `autopilot` = `config.autopilot && damage.autopilotUnit ? 'basic' : 'none'`

---

### `game/assets/scripts/ui/ShipMarketController.ts`

Cocos component attached to root node of ShipMarket.scene.

**Properties (wired in editor):**
- `lotCards: Node[]` — 3 card nodes
- `hopButton: Button`
- `hopCostLabel: Label`
- `marketListPanel: Node`
- `detailPanel: Node`
- `detailController: ShipDetailController`

**Methods:**
- `onLoad()` — load ships.json via Cocos Resources, generate lots, render cards
- `onCardTap(index: number)` — show detail panel for lot[index]
- `onHopTap()` — deduct hop cost, regenerate lots, update UI
- `_renderCard(node: Node, lot: ShipLot)` — fill card UI fields

---

### `game/assets/scripts/ui/ShipDetailController.ts`

Cocos component on `ShipDetailPanel` node.

**Properties:**
- All stat labels, damage row nodes, buy button, back button

**Methods:**
- `showLot(lot: ShipLot)` — populate all fields, highlight damaged rows red
- `onBuyTap()` — call ShipMarket.purchase(), save via SaveManager, load MainMenu
- `onBackTap()` — hide detail panel, show list panel

---

### `game/assets/scenes/ShipMarket.scene`

Single scene with two panels:
- **MarketListPanel** — 3 cards + hop button
- **ShipDetailPanel** (hidden by default) — full stats + buy/back

Canvas: 1920×1080, NO_BORDER mode (consistent with other scenes).

---

## Testing Strategy

### Unit tests — `tests/unit/ShipLotGenerator.test.ts`
- `pickCondition()` returns only valid values
- `generateDamage('new')` returns all fields at 1.0 / true
- `generateDamage('used')` returns engine within [0.10, 0.90]
- `calculatePrice()` new = basePrice, used < basePrice, incomplete < basePrice

### Unit tests — `tests/unit/ShipMarket.test.ts`
- `generateLots()` returns exactly 3 items
- `generateLots()` has no duplicate ship ids
- `generateLots()` guarantees at least 1 affordable lot
- `canAfford()` true when balance >= price, false otherwise
- `purchase()` deducts price from balance
- `purchase()` sets playerData.ship with correct degraded stats
- `getHopCost(0)` → 0, `getHopCost(1)` → 5000, `getHopCost(2)` → 10000, `getHopCost(99)` → 10000

---

## Implementation Tasks

### Wave 1 (parallel)

**Task 1 — Types & ships.json**
- Add `ShipClass`, `ShipCondition`, `ShipDamage`, `ShipLot` to Types.ts
- Replace existing `ShipConfig` with extended version
- Add `MARKET_HOP_COSTS` constant
- Create `game/assets/resources/configs/ships.json` with 20 ships

**Task 2 — ShipLotGenerator**
- Create `game/assets/scripts/economy/ShipLotGenerator.ts`
- Tests: `tests/unit/ShipLotGenerator.test.ts` (8+ tests)

**Task 3 — ShipMarket business logic**
- Create `game/assets/scripts/economy/ShipMarket.ts`
- Tests: `tests/unit/ShipMarket.test.ts` (8+ tests)

### Wave 2 (after Wave 1)

**Task 4 — ShipMarketController + scene**
- Create `game/assets/scripts/ui/ShipMarketController.ts`
- Create `game/assets/scripts/ui/ShipDetailController.ts`
- Create `game/assets/scenes/ShipMarket.scene` in Cocos Editor
  - MarketListPanel: 3 card nodes + hop button + hop cost label
  - ShipDetailPanel: all stat rows + damage indicators + buy/back buttons

---

## Verification Plan

1. `npm test` — all unit tests pass (16+ new tests)
2. `npm run typecheck` — no type errors
3. Manual: Play → Boot → Onboarding → CharacterCreation → ShipMarket
4. Manual: 3 cards visible, tap → detail shows all stats
5. Manual: damaged stats shown in red
6. Manual: buy → balance deducted → MainMenu loaded
7. Manual: hop button — first free, second costs 5 000, third costs 10 000
8. Manual: at least 1 card always affordable on any starting balance
