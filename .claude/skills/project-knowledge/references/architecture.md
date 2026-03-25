---
name: Architecture and Tech Stack
description: Technology stack, project structure, key dependencies, data flow, and architectural decisions
type: reference
---

# Technical Architecture

## Technology Stack

### Core Framework
- **Game Engine:** Cocos Creator 3.8.x LTS
- **Language:** TypeScript
- **Platform Target:** Web (HTML5) for Yandex Games — desktop and mobile browsers
- **Build System:** Cocos Creator built-in pipeline (web-mobile target)

### Development Tools
- **IDE:** VS Code with Cocos Creator extension
- **Version Control:** Git + GitHub
- **Package Management:** npm (via Cocos Creator)
- **Graphics:** Figma (UI mockups) + Aseprite or Illustrator (sprite art — vector style per ux-guidelines)
- **Audio:** BFXR / Audacity for sound effects

### Key Dependencies
- **Cocos Creator 3.8.x LTS:** 2D rendering, UI system, scene management, animation, physics
- **TypeScript:** Type safety for complex game state and economy logic
- **Yandex Games SDK (`@yandex-games/sdk`):** Auth, leaderboards, rewarded ads, IAP, cloud saves
- **Colyseus (future, Phase 3):** WebSocket-based multiplayer server framework

### Why This Stack
- **Cocos Creator 2D:** Excellent WebGL export, lightweight bundles, good mobile performance in browser, strong TypeScript support, visual editor
- **2D over 3D:** Smaller bundle size (critical for Yandex Games load time limits), better performance on low-end mobile devices, faster art pipeline for solo developer
- **Yandex Games SDK:** Required for platform monetization and social features

## Canvas & Resolution Settings (Cocos Creator 3.8.8)

- **Design Resolution:** 1920 × 1080 (Full HD, landscape base)
- **Set in:** Project Settings → General → Default canvas setting
- **Canvas Fit Mode:** `fitHeight ✓`, `fitWidth ☐` — height locked at 1080, width scales with aspect ratio
- **Build Target:** Web Mobile — auto-resizes to browser window on desktop and mobile
- **Orientations (mobile):** Portrait + Landscape Left + Landscape Right — set in Build panel per platform
- **Safe Area:** add `SafeArea` component directly on Canvas node in each scene — CC3.8 handles it automatically via `sys.getSafeAreaRect()`, no wrapper node needed
- **Widget Align Mode:** use `ON_WINDOW_RESIZE` for all UI elements (recalculates on window resize, not every frame)
- **Standard Widget margins (1080p):** edge buttons 30px; AdvanceButton bottom 80px; text labels left/right 120px, bottom 180px

## Project Structure

```
skyFi/
├── .claude/
│   └── skills/project-knowledge/   # AI context documentation
├── docs/
│   └── CONCEPT.md                  # Game design concept v0.3
├── work/
│   └── backlog/                    # features.md, roadmap.md
├── game/                           # Cocos Creator project root (created during dev)
│   ├── assets/
│   │   ├── scenes/                 # Game scenes
│   │   │   ├── Boot.scene          # Initialization, SDK setup
│   │   │   ├── MainMenu.scene      # Ship market, player stats
│   │   │   ├── StarMap.scene       # Universe map, route planning
│   │   │   ├── Travel.scene        # In-flight: scanner, events, HUD
│   │   │   └── Station.scene       # Planet/station UI
│   │   ├── scripts/
│   │   │   ├── managers/           # Singletons: Game, Scene, Economy, YandexSDK, Save
│   │   │   ├── travel/             # TravelController, Scanner, EventSystem, Hibernation
│   │   │   ├── map/                # StarMap, Route, Planet, Channel
│   │   │   ├── ship/               # Ship, ModuleSlot, Autopilot, Crew
│   │   │   ├── economy/            # Market, Contract, Station, PriceEngine
│   │   │   ├── events/             # RandomEvent, EventResolver, EventTypes
│   │   │   ├── ui/                 # HUD, Panels, Modals, LeaderboardUI
│   │   │   └── utils/              # Constants, Helpers, Types
│   │   ├── prefabs/                # Ship, Planet, Station, EventCard, ModuleSlot UI
│   │   ├── resources/
│   │   │   ├── textures/           # Sprites, backgrounds, UI elements
│   │   │   ├── audio/              # Music, SFX
│   │   │   └── configs/            # planets.json, ships.json, modules.json, events.json
│   │   └── fonts/
│   └── settings/                   # Cocos Creator project settings
├── old/                            # Previous framework files (archived)
├── CLAUDE.md
├── .gitignore
└── README.md
```

## Key Components

### Manager System (Singletons)
- **GameManager:** Global state, player data, session tracking
- **EconomyManager:** Prices, market fluctuation, contract generation
- **YandexSDKManager:** Wraps SDK calls — ads, payments, leaderboards, cloud save
- **SaveManager:** localStorage (dev) → Yandex playerStorage (production)
- **EventManager:** Random event pool, probability weights, resolution logic

### Core Systems
- **Ship System:** Module slots, traction calculation, fuel consumption formula
- **Travel System:** Real-time movement on star map, scanner mini-interactions, hibernation capsule
- **Route System:** Distance calculation (Euclidean × 1000), autopilot pathfinding (Dijkstra for Pro)
- **Event System:** Event probability by route zone, decision tree, outcome application
- **Station System:** Ownership, level progression, income calculation from traffic

## Data Flow

1. **Boot:** Yandex SDK init → load player save → apply to GameManager
2. **Main Menu:** Show ship market or player HQ based on save state
3. **Star Map:** Player selects destination → route calculated → fuel check
4. **Travel Start:** Travel scene loads → real-time ship movement begins
5. **During Travel:** Scanner events, crew tasks, random events fire on timeline
6. **Event Resolution:** Player decision → outcome applied (fuel, cargo, money, ship damage)
7. **Arrival:** Planet/station scene → trade, refuel, take contracts, upgrade
8. **Save:** After each major action → SaveManager persists state

## Data Model

Player state is persisted via SaveManager and includes: KosmoCoins balance, owned ship with all its stats (fuel level, tank volume, speed, fuel consumption, traction slots used/total, autopilot tier, hull integrity), equipped modules list, crew members with roles and experience, current cargo hold contents, owned stations with their levels and positions, per-planet reputation scores, cargo license level, and aggregate stats for leaderboards.

Planet and ship configs live in JSON files under `game/assets/resources/configs/`. Each planet config carries: id, name, map coordinates (x/y), primary resource type, list of required module types for access, current fuel price, and trade price multiplier. Ship configs carry the same stat fields as ship purchase market cards.

Data shapes are defined in TypeScript interfaces under `game/assets/scripts/utils/Types.ts` once that file is created during development.

## External Integrations

### Yandex Games SDK
- **Auth:** `YaGames.init()` + player identification
- **Cloud Save:** `playerStorage.setData / getData`
- **Leaderboards:** Score submission for 5 separate boards
- **Rewarded Ads:** Before hibernation, contract bonus, emergency refuel
- **IAP:** KosmoCoins packs, premium ships, season pass, VIP
- **Loading API:** `features.LoadingAPI.ready()` — required by platform
