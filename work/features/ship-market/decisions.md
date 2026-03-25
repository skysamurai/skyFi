# Ship Market — Decisions Log

## Task 1: Types & ships.json
**Summary:** Added ShipClass, ShipCondition, ShipDamage, ShipLot types and extended ShipConfig with shipClass, basePrice, armor, cargoSlots, hasAsteroidShield, hasWeapons fields. Created ships.json with 20 ship configs (5 classes x 4 variants). Added MARKET_HOP_COSTS, SHIP_PRICE_MIN, SHIP_PRICE_MAX constants.
**Decisions:** ShipConfig.autopilot changed from string union ('none'|'basic'|'pro') to boolean per tech-spec. ShipState retains the old string union for runtime state — no conflict. ShipLot is defined before ShipConfig in source (forward reference) which TypeScript handles fine.
**Review:** `work/features/ship-market/logs/working/task-1/code-reviewer-round1.json`

## Task 2: ShipLotGenerator
**Summary:** Created `ShipLotGenerator` static class in `game/assets/scripts/economy/ShipLotGenerator.ts` with 4 methods: `pickCondition()` (30/50/20% distribution for new/used/incomplete), `generateDamage()` (condition-based per-system damage ranges), `calculatePrice()` (condition-aware pricing with 30% floor), `generate()` (full ShipLot assembly). 15 unit tests covering all spec requirements.
**Decisions:** No deviations from spec. `randRange` helper kept as module-private function (not exported). `Math.round` used for price to guarantee integer output. No dependency injection for Math.random — tests use statistical sampling with generous tolerance bands instead.
**Review:** `work/features/ship-market/logs/working/task-2/code-reviewer-round1.json`, `work/features/ship-market/logs/working/task-2/test-reviewer-round1.json`
