# SkyFi — Feature Backlog

---

## Phase 1 — MVP (Solo)

## 1. Onboarding & Start
**Priority:** Critical
**Status:** Planned
**Description:** Player receives a random starting sum (800K–2M KosmoCoins) from selling father's house. Short narrative intro (text/art). Leads directly into ship market.

## 2. Ship Market
**Priority:** Critical
**Status:** Planned
**Description:** Player browses and purchases one of 10 ships. Each ship card shows: price, speed, tank volume, fuel consumption, traction slots, autopilot availability. Purchase deducts balance. Ship is then owned permanently.

## 3. Module System
**Priority:** Critical
**Status:** Planned
**Description:** Player equips modules into traction slots before departure. Module types: fuel tank, fuel boost (consumable), cargo shield, heat protection, engine boosters, medical bay, hazard detector, autopilot module, docking module, resource scanner, shield generator. Traction overflow blocks launch. Each filled slot: speed −5%, fuel consumption +8%.
**Dependencies:** Ship Market (#2)

## 4. Star Map — Sector 1
**Priority:** Critical
**Status:** Planned
**Description:** 2D animated star map with 5 planets (Earth, Moon, Mars, Venus, Mercury), routes between them, and fuel channel passes. Player taps destination to plan route. Basic route line shown with estimated fuel cost. Planets blocked without required module type.
**Dependencies:** Module System (#3)

## 5. Real-time Travel
**Priority:** Critical
**Status:** Planned
**Description:** Ship animates along the route on the star map in real time. Fuel burns during travel. Player sees live HUD: fuel gauge, balance, cargo slots. Travel can be cancelled and rerouted.
**Dependencies:** Star Map (#4)

## 6. In-flight Gameplay
**Priority:** Critical
**Status:** Planned
**Description:** During travel: scanner (tap space objects for bonuses), thrust slider (speed vs fuel), crew task pop-ups (quick interactions for small bonuses), radio intercepts (intel about destination prices). Keeps player engaged during flight.
**Dependencies:** Real-time Travel (#5)

## 7. Hibernation Capsule
**Priority:** Critical
**Status:** Planned
**Description:** Player can skip remaining travel time. Options: watch rewarded ad (free) or pay KosmoCoins. Warning shown: all route events will be missed. If critical event fires during hibernation, emergency wake-up triggers.
**Dependencies:** Real-time Travel (#5)

## 8. Random Events System
**Priority:** Critical
**Status:** Planned
**Description:** Events fire on a probabilistic timeline during travel. Positive: emergency shuttle bonus, drifting cargo, lone trader. Negative: pirates (pay/flee/fight), asteroid cloud, plague (needs medical bay), hull breach, gravity storm. Neutral: patrol check, passenger. Each event is a card with 2–3 decision options and outcomes.
**Dependencies:** Real-time Travel (#5)

## 9. Planet / Station Screen
**Priority:** Critical
**Status:** Planned
**Description:** On arrival: tabs for Trade (buy/sell resources with dynamic prices), Contracts (take delivery orders), Fuel (refuel at local price), Upgrades (buy modules). Each planet has a unique available resource and base price.

## 10. Contract System
**Priority:** Critical
**Status:** Planned
**Description:** Player accepts cargo delivery contracts: fixed payout on delivery. Contracts have optional deadline (miss = penalty). Player can hold multiple contracts simultaneously if cargo slots allow.
**Dependencies:** Planet Screen (#9)

## 11. Resource Trading
**Priority:** Critical
**Status:** Planned
**Description:** Buy resources cheap at one planet, sell at another for profit. Prices vary by planet and fluctuate over time. No multiplayer price effect in MVP (static fluctuation algorithm).
**Dependencies:** Planet Screen (#9)

## 12. Basic Autopilot
**Priority:** Critical
**Status:** Planned
**Description:** Available on select ships or as purchasable module. Shows: distance, estimated fuel needed, whether current fuel is sufficient, suggested refuel stops. Does not auto-fly — only advises.
**Dependencies:** Star Map (#4)

## 13. Yandex Games SDK Integration
**Priority:** Critical
**Status:** Planned
**Description:** SDK init, LoadingAPI.ready(), cloud save (playerStorage), rewarded ads (hibernation skip, contract bonus, emergency refuel), leaderboard score submission.

## 14. Save System
**Priority:** Critical
**Status:** Planned
**Description:** Full player state persisted: balance, ship, modules, cargo, reputation, stats. Dev: localStorage. Production: Yandex playerStorage. Auto-save after each major action.

## 15. Adaptive UI (Desktop + Mobile)
**Priority:** Critical
**Status:** Planned
**Description:** Responsive layout via Cocos Creator Widget system. Touch-optimized: large tap targets, swipe map panning, bottom-anchored navigation. Tested on portrait and landscape mobile.

---

## 36. Galaxy Map — Solar System (Galaxy 1)
**Priority:** Important
**Status:** Idea
**Description:** Interactive 2D map of Galaxy 1 (Solar System, 5 planets: Earth, Moon, Mars, Venus, Mercury). Player starts on Earth. Each planet has icons showing available services: ship market (60% of planets), ship shop (10%, min 1), repair dock (50%). Tap planet → travel or view services. Foundation for all inter-planet navigation.
**Dependencies:** Star Map (#4)

## 37. Galaxy Progression System
**Priority:** Important
**Status:** Idea
**Description:** 5 galaxies total, unlocked sequentially by completing a construction objective in the current galaxy (build a Gate or Station). Galaxy connections are non-linear — e.g. Galaxy 1→2, 2→4 or 2→5, 4→3 or 4→5. Multiple unlock paths possible. Each galaxy has 10–30 planets with their own ship pool, services, and economy.
**Dependencies:** Galaxy Map (#36)

## 38. Galaxy-Specific Ships
**Priority:** Important
**Status:** Idea
**Description:** Each galaxy has its own ship pool with unique visual style and special mechanics (TBD when reaching that galaxy). Galaxy 1 = 20 ships (current). Future galaxies add new ships with unique abilities/traits not available in earlier galaxies. Ships from earlier galaxies remain usable.
**Dependencies:** Galaxy Progression (#37)

---

## Phase 2 — Stations & Leaderboard

## 16. Full Star Map (3 Sectors, All Planets)
**Priority:** Important
**Status:** Planned
**Description:** Expand from 5 to 10 planets across 3 sectors. Sector 2: gas giants (Jupiter, Saturn — need boosters). Sector 3: outer planets (Uranus, Neptune, Sun — need heat + boosters). Sectors unlock with player progression.

## 17. Fuel Channel Passes
**Priority:** Important
**Status:** Planned
**Description:** Speed corridor routes between planets that require a paid pass (one-time or permanent). Without pass: longer route, more fuel. Pass purchased at planet or station market.

## 18. Space Stations
**Priority:** Important
**Status:** Planned
**Description:** Player buys a station at a map position. Develops it through 5 levels: L1 fuel station → L2 trade post → L3 repair dock → L4 warehouse (passive income) → L5 command center (issues contracts). Other players (or NPCs in solo) visiting generates income for owner. Station upgrades cost KosmoCoins. Small passive tax per owned station.
**Dependencies:** Full Star Map (#16)

## 19. Leaderboards (Yandex)
**Priority:** Important
**Status:** Planned
**Description:** 5 separate leaderboard categories: Wealthiest (balance), Best Traders (trade volume), Best Haulers (completed contracts), Station Empires (total station value), Most Dangerous (pirate attacks). Seasonal (weekly/monthly) + all-time tables.
**Dependencies:** Yandex SDK (#13)

## 20. IAP — KoinPacks & Premium Items
**Priority:** Important
**Status:** Planned
**Description:** Real-money purchases via Yandex Payments: KosmoCoins packs (S/M/L/XL), premium ships (unique models), enhanced modules, station starter pack, season pass, Autopilot Pro, VIP (no ads + 10% income bonus), ship/corp cosmetics.
**Dependencies:** Yandex SDK (#13)

## 21. Autopilot Pro
**Priority:** Important
**Status:** Planned
**Description:** Dijkstra-based optimal route calculation considering fuel prices along route, channel costs, portal availability, and risk zones. Offline autonomous flights (ship runs route while player is offline — available as IAP).
**Dependencies:** Autopilot Basic (#12)

## 22. Crew System
**Priority:** Important
**Status:** Planned
**Description:** Hire up to 3 crew members per ship. Types: Navigator (−10% fuel), Engineer (auto-repairs hull), Trader (+5% sell price). Crew gain experience with flights and level up passively.

## 23. Cargo Insurance
**Priority:** Important
**Status:** Planned
**Description:** Before departure, insure cargo for a % of its value. On loss (pirates, accident) — insurance pays out. Without insurance — full cargo loss.

## 24. Crafting (Basic)
**Priority:** Nice-to-have
**Status:** Planned
**Description:** Combine resources at planets/stations to create higher-value goods. Example: Iron + Hydrogen → Fuel Cells (sells for 3× components). Recipes found during travel or purchased.

## 25. Reputation System
**Priority:** Important
**Status:** Planned
**Description:** Separate reputation score per planet/faction. Higher rep: better contracts, discounts, access to restricted zones. Pirate attacks reduce rep with peaceful factions. Broken contracts reduce rep with that planet.

---

## Phase 3 — Multiplayer

## 26. Shared Market
**Priority:** Important
**Status:** Planned
**Description:** Resource prices influenced by aggregate player supply/demand. Player actions (mass-buying a resource) create real price shifts. Requires backend.

## 27. Player-to-Player Trading
**Priority:** Important
**Status:** Planned
**Description:** Direct trade between players at shared stations. Player-posted buy/sell orders (auction house style).
**Dependencies:** Shared Market (#26)

## 28. PvP Zones & Piracy
**Priority:** Important
**Status:** Planned
**Description:** Designated PvP sectors where players can attack other players' convoys. Attacker risk: bounty system. Defender: cargo shield module reduces losses. No forced PvP outside designated zones.

## 29. Corporations / Guilds
**Priority:** Important
**Status:** Planned
**Description:** Create or join a corporation. Shared fleet, warehouse, station ownership. Corporate treasury. Corp leaderboard. Corp vs corp trade wars.
**Dependencies:** Multiplayer backend (#26)

---

## Phase 4 — Empire Wars

## 30. Station Capture (PvP)
**Priority:** Nice-to-have
**Status:** Planned
**Description:** In PvP sectors, corporations can raid and capture rival stations. Defenders set up turrets and allied guards. Captured station generates income for new owner for a limited period.
**Dependencies:** Corporations (#29)

## 31. Sector Control
**Priority:** Nice-to-have
**Status:** Planned
**Description:** Corporations contest control of entire sectors. Controlling corp sets toll prices on all channel passes in that sector. Weekly reset with competition.
**Dependencies:** Station Capture (#30)

## 32. Black Market
**Priority:** Nice-to-have
**Status:** Planned
**Description:** Illegal trade at certain planets — high profit, high risk (customs, targeted piracy). Unique items only available here. Requires black market license (reputation-gated).

## 33. Hidden Planets & Anomalies
**Priority:** Nice-to-have
**Status:** Planned
**Description:** Secret planets/anomalies unlock by completing specific conditions. First-discoverer bonus. Artifacts found in anomalies provide rare ship enhancements.

## 35. Military Ship Class
**Priority:** Nice-to-have
**Status:** Idea
**Description:** Add a dedicated military ship archetype to the ship market pool — high armor, built-in weapons and asteroid shield, moderate cargo. Role badge shown on market card. Fits players who prioritize protection over trade volume.

---

## 34. Seasonal Events
**Priority:** Nice-to-have
**Status:** Planned
**Description:** Time-limited events affecting the economy (asteroid storm → metals spike), map (new temporary routes), or introducing unique contracts and rewards. Monthly cadence.
