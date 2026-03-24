---
name: Architecture and Tech Stack
description: Technology stack, project structure, key dependencies, data flow, and architectural decisions
type: reference
---

# Technical Architecture

## Technology Stack

### Core Framework
- **Game Engine:** Cocos Creator 3.8.5 LTS
- **Programming Language:** TypeScript 4.x
- **Platform Target:** Web (HTML5) for Yandex.Games
- **Build System:** Cocos Creator built-in build pipeline

### Development Tools
- **IDE:** VS Code with Cocos Creator extension
- **Version Control:** Git with GitHub
- **Package Management:** npm (via Cocos Creator)
- **Graphics Editor:** Aseprite / Photoshop for pixel art
- **Audio Tools:** BFXR / Audacity for sound effects

### Key Dependencies
- **Cocos Creator 3.8.5 LTS:** Primary game engine with 2D rendering, physics, UI system
- **TypeScript:** Strong typing for maintainability and autocompletion
- **Yandex.Games SDK:** Platform integration (auth, leaderboards, ads, payments)
- **Physics:** Built-in Box2D (Cocos PhysicsSystem2D) for collision detection
- **UI System:** Cocos Creator UI components (Widget, Layout, Canvas)

### Why This Stack?
- **Cocos Creator 3.8.5 LTS:** Proven stability, excellent WebGL export, strong TypeScript support, visual editor for rapid prototyping
- **TypeScript:** Type safety reduces runtime errors, better IDE support, easier refactoring for complex game state management
- **Web Target:** Direct compatibility with Yandex.Games platform requirements
- **Built-in Physics:** Box2D integration simplifies ricochet mechanics implementation

## Project Structure

### Directory Layout
```
SectorOfDeath-cocos/
├── assets/
│   ├── scenes/                 # Game scenes (main menu, recon, tactical, upgrade)
│   ├── scripts/                # TypeScript components organized by feature
│   │   ├── managers/           # Singleton managers (Game, Scene, Resource, YandexSDK, Save)
│   │   ├── recon/              # Recon scene components (GridGenerator, Cell, ReconController)
│   │   ├── tactical/           # Tactical scene components (AimSystem, RicochetPhysics, Enemy)
│   │   ├── ui/                 # UI components (ResourcePanel, VictoryScreen, Settings)
│   │   └── utils/              # Utility functions and constants
│   ├── prefabs/                # Reusable prefabs (Cell, Enemy, Obstacle, Bullet)
│   ├── resources/              # Dynamic assets
│   │   ├── textures/           # Sprite sheets and images
│   │   ├── audio/              # Music and sound effects
│   │   └── configs/            # JSON configuration files
│   ├── animations/             # Animation clips
│   └── fonts/                  # Font assets
├── settings/                   # Cocos Creator project settings
├── packages/                   # npm packages
└── build/                     # Built game output
```

### Key Components

#### Scene Management
- **Main Menu Scene:** Game entry point with "New Game", "Continue", "Settings" options
- **Recon Scene:** Grid-based exploration with Minesweeper mechanics
- **Tactical Scene:** Combat phase with ricochet shooting physics
- **Upgrade Scene:** Post-level enhancement selection screen

#### Manager System (Singleton Pattern)
- **GameManager:** Global game state, player progress, resource tracking
- **SceneManager:** Handles scene transitions and persistence
- **ResourceManager:** Asset loading and caching
- **YandexSDKManager:** Platform SDK integration wrapper
- **SaveManager:** Local storage → Yandex SDK migration path

#### Gameplay Components
- **GridGenerator:** Procedural field generation with enemy placement
- **Cell Component:** Individual grid cell behavior (states: hidden, revealed, enemy, number)
- **AimSystem:** Ricochet trajectory prediction and visualization
- **RicochetPhysics:** Raycast-based collision detection with reflection calculations
- **Enemy Component:** Enemy AI and type-specific behavior

## Data Flow

### Game State Flow
1. **Initialization:** Yandex SDK init → GameManager setup → Load saved progress
2. **Recon Phase:** Grid generation → Player cell selection → Resource deduction
3. **Combat Trigger:** Enemy cell discovered → Scene transition → Tactical setup
4. **Tactical Phase:** Aim system activation → Ricochet calculation → Combat resolution
5. **Result Processing:** Victory/Defeat evaluation → Progress saving → Scene transition

### Resource Management
- **Health:** Tracks squad members, zero results in defeat
- **Ammo:** Limited per combat encounter, strategic conservation required
- **Command Points:** Action currency for both recon and combat phases
- **Progression Currency:** Earned after successful levels for upgrades

### Save System
1. **MVP:** localStorage for rapid prototyping
2. **Production:** Yandex.Games playerStorage API for cloud persistence
3. **Migration Path:** localStorage fallback with SDK upgrade capability

## Data Model

### Player Data
```typescript
interface PlayerData {
  currentLevel: number;
  resources: {
    health: number;
    ammo: number;
    commandPoints: number;
    currency: number;
  };
  upgrades: Upgrade[];
  achievements: Achievement[];
  settings: GameSettings;
}
```

### Level Configuration
```typescript
interface LevelConfig {
  gridSize: { width: number; height: number };
  enemyCount: number;
  enemyTypes: EnemyType[];
  resourceAllocation: {
    health: number;
    ammo: number;
    commandPoints: number;
  };
  obstacles: ObstacleConfig[];
}
```

### Enemy Types
```typescript
enum EnemyType {
  INFANTRY = 'infantry',      // 1 hit, standard behavior
  MACHINE_GUNNER = 'machine_gunner',  // 2 hits, raises alarm
  SNIPER = 'sniper',          // Requires ricochet hit
  OFFICER = 'officer',        // Calls reinforcements
  MINE = 'mine'               // Explosive trap
}
```

## External Integrations

### Yandex.Games SDK
- **Authentication:** YaGames.init() for user identification
- **Progress Saving:** playerStorage.setData/getData
- **Leaderboards:** Score submission and ranking
- **Achievements:** Unlock tracking and display
- **Advertising:** Interstitial ads between levels/on defeat
- **Analytics:** Gameplay event tracking

### Build and Deployment
- **Export Format:** Web (HTML5) single-page application
- **Asset Optimization:** Texture atlases, audio compression
- **Bundle Splitting:** Code and asset separation for faster loading
- **CDN Deployment:** Yandex.Games platform hosting