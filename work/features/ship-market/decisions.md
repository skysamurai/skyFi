# Ship Market — Decisions Log

## Task 1: Types & ships.json
**Summary:** Added ShipClass, ShipCondition, ShipDamage, ShipLot types and extended ShipConfig with shipClass, basePrice, armor, cargoSlots, hasAsteroidShield, hasWeapons fields. Created ships.json with 20 ship configs (5 classes x 4 variants). Added MARKET_HOP_COSTS, SHIP_PRICE_MIN, SHIP_PRICE_MAX constants.
**Decisions:** ShipConfig.autopilot changed from string union ('none'|'basic'|'pro') to boolean per tech-spec. ShipState retains the old string union for runtime state — no conflict. ShipLot is defined before ShipConfig in source (forward reference) which TypeScript handles fine.
**Review:** `work/features/ship-market/logs/working/task-1/code-reviewer-round1.json`

## Task 2: ShipLotGenerator
**Summary:** Created `ShipLotGenerator` static class in `game/assets/scripts/economy/ShipLotGenerator.ts` with 4 methods: `pickCondition()` (30/50/20% distribution for new/used/incomplete), `generateDamage()` (condition-based per-system damage ranges), `calculatePrice()` (condition-aware pricing with 30% floor), `generate()` (full ShipLot assembly). 15 unit tests covering all spec requirements.
**Decisions:** No deviations from spec. `randRange` helper kept as module-private function (not exported). `Math.round` used for price to guarantee integer output. No dependency injection for Math.random — tests use statistical sampling with generous tolerance bands instead.
**Review:** `work/features/ship-market/logs/working/task-2/code-reviewer-round1.json`, `work/features/ship-market/logs/working/task-2/test-reviewer-round1.json`

## Task 3: ShipMarket
**Summary:** Created `ShipMarket` static class in `game/assets/scripts/economy/ShipMarket.ts` with 4 methods: `generateLots()` (Fisher-Yates shuffle, 3 lots, affordable guarantee via cheapest-config fallback), `canAfford()` (balance >= price), `purchase()` (immutable PlayerData update, ShipLot→ShipState mapping with damage-degraded speed/fuelConsumption/hullIntegrity/autopilot), `getHopCost()` (0/5000/10000). 19 unit tests covering all 12 required TDD anchors plus 7 additional edge cases.
**Decisions:** No deviations from spec. `fisherYatesShuffle` kept as module-private function. `purchase()` uses spread operator for immutability — input PlayerData never mutated. `Math.max(fuelSystem, 0.01)` guards division by zero. Affordable fallback generates cheapest config as `condition='new'` and replaces lots[2].
**Review:** `work/features/ship-market/logs/working/task-3/code-reviewer-round1.json`, `work/features/ship-market/logs/working/task-3/test-reviewer-round1.json`

## Task 4: ShipMarketController + ShipDetailController
**Summary:** Created `MarketSessionData` (static transfer object with `lots`, `hopCount`, `currentPlanetId`), `ShipMarketController` (loads ships.json, renders 3 lot cards, handles hop/card tap), `ShipDetailController` (shows full stats with damage highlighting, buy/back actions). Updated `CharacterCreationController.onConfirm()` → `loadScene('ShipMarket')`. `ShipMarket.scene` created in Cocos Editor.
**Deviations from spec:**
- Hop logic changed: hop 0 = free, hop 1 = 10 000 ₽, hop 2 = rewarded ad, hop 3+ = blocked (spec had 0/5000/10000+). Added `isHopRewardedAd()` and `isHopBlocked()` to `ShipMarket`.
- `ShipMarketController` extended with background slide animation (`bgCurrent`/`bgNext` nodes, `tween`-based slide, 0.4s), `balanceLabel` display, and `currentPlanetId` tracking in `MarketSessionData`.
- `PlayerData` type extended with `currentPlanet: string` field (needed for purchase to persist planet context).
**Review:** `work/features/ship-market/logs/working/task-4/code-reviewer-1.json`
