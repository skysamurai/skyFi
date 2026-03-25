# Code Review Request: Task 1 — Types & ships.json

## Reviewer: code-reviewer-1
## Date: 2026-03-25

## Files Changed
- `game/assets/scripts/utils/Types.ts` — added ShipClass, ShipCondition, ShipDamage, ShipLot types; replaced ShipConfig with extended version; added MARKET_HOP_COSTS, SHIP_PRICE_MIN, SHIP_PRICE_MAX constants
- `game/assets/resources/configs/ships.json` — new file, 20 ship configs (5 classes x 4 variants)

## Diff

```diff
diff --git a/game/assets/scripts/utils/Types.ts b/game/assets/scripts/utils/Types.ts
index cb6eac1..a6d004e 100644
--- a/game/assets/scripts/utils/Types.ts
+++ b/game/assets/scripts/utils/Types.ts
@@ -64,17 +64,53 @@ export interface PlanetConfig {
   tradeMultiplier: number;
 }

+// Ship class grouping
+export type ShipClass = 'scavenger' | 'courier' | 'trader' | 'veteran' | 'flagship';
+
+// Ship condition on the market lot
+export type ShipCondition = 'new' | 'used' | 'incomplete';
+
+// Per-system damage (all values 0.0–1.0, where 1.0 = fully functional)
+export interface ShipDamage {
+  engine: number;
+  fuelSystem: number;
+  cargoHold: number;
+  asteroidShield: boolean;
+  weapons: boolean;
+  autopilotUnit: boolean;
+  armor: number;
+}
+
+// A market lot = ship config + condition + current damage + price
+export interface ShipLot {
+  config: ShipConfig;
+  condition: ShipCondition;
+  damage: ShipDamage;
+  price: number;
+}
+
 export interface ShipConfig {
   id: string;
   name: string;
-  price: number;
-  tankVolume: number;
+  shipClass: ShipClass;
+  basePrice: number;
   speed: number;
+  tankVolume: number;
   fuelConsumption: number;
   tractionSlots: number;
-  autopilot: 'none' | 'basic' | 'pro';
+  autopilot: boolean;
+  armor: number;
+  cargoSlots: number;
+  hasAsteroidShield: boolean;
+  hasWeapons: boolean;
 }

+// Market hop costs: index 0 = first hop (free), 1 = second, 2+ = 10_000
+export const MARKET_HOP_COSTS = [0, 5_000, 10_000] as const;
+
+export const SHIP_PRICE_MIN = 500_000;
+export const SHIP_PRICE_MAX = 10_000_000;
+
 export type ModuleType =
```

ships.json: 20 entries, new file (too large for inline, see file directly).

## Verification Results
- `npm run typecheck` — PASS (no errors)
- `npm run lint` — PASS (0 errors, 12 pre-existing warnings)
- `ships.json` count — 20 entries confirmed
- No Cocos imports in Types.ts

## Review Checklist
- [ ] All required types exported (ShipClass, ShipCondition, ShipDamage, ShipLot)
- [ ] ShipConfig has all new fields per spec
- [ ] MARKET_HOP_COSTS is readonly tuple
- [ ] ships.json has exactly 20 objects (5 classes x 4)
- [ ] Price ranges match spec per class
- [ ] Stats grow proportionally with class
- [ ] No breaking changes to existing code
