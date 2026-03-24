# SkyFi — Roadmap

## Development Approach
Phased development across 4 phases. Each phase produces a shippable build. Phase 1 = Yandex Games launch.

---

## Phase 1 — MVP: Solo Launch on Yandex Games
**Goal:** Playable, monetizable solo game on Yandex Games (desktop + mobile)

**Features:** #1–15 (see features.md)
- Onboarding + start (father's house, random money)
- Ship market (5 ships)
- Module system (6 module types)
- Star Map — Sector 1 (5 planets)
- Real-time travel with in-flight gameplay
- Hibernation capsule
- Random events (8 event types)
- Planet / station screen
- Contracts + resource trading
- Basic autopilot
- Yandex SDK: rewarded ads + cloud save
- Adaptive UI: desktop + mobile

**Exit Criteria:**
- Full play loop works: start → buy ship → travel → trade → repeat
- Rewarded ads integrated and working
- Cloud save persists across sessions
- Passes Yandex Games moderation
- Playable on mid-range mobile (stable 30+ FPS)

---

## Phase 2 — Stations & Economy
**Goal:** Deep progression loop, monetization expansion, leaderboards

**Features:** #16–25
- Full star map: 3 sectors, all 10 planets
- Fuel channel passes
- Space stations (buy, develop L1–L5)
- Leaderboards (5 boards)
- IAP: KoinPacks, premium ships, station pack, season pass, VIP
- Autopilot Pro (Dijkstra + offline flights)
- Crew system
- Cargo insurance
- Reputation system
- Crafting (basic)

**Exit Criteria:**
- Station passive income loop is functional
- Leaderboards populated with real data
- IAP purchases process correctly via Yandex Payments
- Progression from Phase 1 save works without reset

---

## Phase 3 — Multiplayer
**Goal:** Shared world economy, player interaction

**Features:** #26–29
- Backend: Node.js + PostgreSQL + Colyseus WebSocket
- Shared dynamic market (player-driven prices)
- Player-to-player trading (auction house)
- PvP zones with piracy mechanics
- Corporations / guilds

**Exit Criteria:**
- 2+ players see the same market prices
- Trades between players complete successfully
- PvP events work in designated zones only
- Corporation creation and membership functional

---

## Phase 4 — Empire Wars
**Goal:** Long-term engagement, endgame content, content expansion

**Features:** #30–34
- Station capture (PvP corporations)
- Sector control and toll system
- Black market
- Hidden planets and anomalies
- Seasonal events

**Exit Criteria:**
- Corporation wars play out over a full weekly cycle
- At least 1 seasonal event deployed and completed
- Hidden content discoverable through normal play
