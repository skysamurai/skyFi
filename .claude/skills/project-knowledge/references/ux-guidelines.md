---
name: UX Guidelines and Design System
description: User interface design principles, visual style, interaction patterns, and accessibility guidelines
type: reference
---

# UX Design System

## Visual Style

### Art Direction
- **Style:** 2D vector/sprite art with a dark space aesthetic — deep blacks, neon accents, star fields
- **Mood:** Lone pilot in vast space — isolation, opportunity, danger
- **Inspiration:** FTL: Faster Than Light UI clarity + modern mobile game polish
- **No pixel art** — clean vector sprites scale better across desktop and mobile resolutions

### Resolution and Scaling
- **Base Canvas:** 1920×1080 (landscape, desktop)
- **Mobile:** Auto-scaled via Cocos Creator Widget + Canvas component, touch targets ≥ 44px
- **UI Layer:** Separate from game layer, always rendered on top

### Color Palette
- **Background:** Deep space `#0A0A1A` with parallax star layers
- **Primary UI:** `#1A2A4A` (dark navy panels)
- **Accent / Interactive:** `#00D4FF` (cyan — tappable elements, highlights)
- **Danger / Pirates:** `#FF3A3A` (red alerts)
- **Success / Profit:** `#00FF88` (green — money earned, safe route)
- **Warning / Low Fuel:** `#FFB800` (amber)
- **Text Primary:** `#FFFFFF`
- **Text Secondary:** `#8899AA`

## Screen Layout

### HUD (Travel Scene — always visible)
Three-zone layout: a fixed top bar showing fuel gauge (current/max), KosmoCoins balance, and cargo slots (used/total); a central area with the star map or travel animation; and a fixed bottom navigation bar with tabs for Map, Contracts, and Ship. All three zones visible at all times during travel.

### Mobile Adaptations
- Bottom navigation bar — thumb-reachable zone
- Large tap targets for all interactive elements (≥ 44px)
- No hover states — all interactions are tap/click
- Swipe gestures for map panning
- Modal sheets slide up from bottom (not center pop-ups) on mobile

## Key Screens

### Onboarding / Start
- Cinematic text: father's letter + random money amount revealed
- Ship market: card grid, each card shows ship stats clearly
- Module shop: slot visualization showing traction limit

### Star Map
- Top-down 2D map with parallax star background
- Planets as labeled icons with resource tooltip on tap
- Routes as lines (white = open, gray = need pass, red = dangerous zone)
- Portals with distinctive glow effect
- Player ship animated along route in real-time

### Travel HUD
- Fuel gauge prominent — burns visibly during flight
- Scanner button: tap to scan nearby space objects
- Thrust slider: speed vs fuel trade-off
- Event cards slide in from right when random event fires
- Hibernation button: prominent but requires confirmation dialog

### Event Card
- Full-screen overlay with dark background
- Event icon + short description (2–3 lines max)
- 2–3 decision buttons, each shows risk/reward hint
- Timer optional for time-pressure events

### Planet / Station Screen
- Tab bar: Trade | Contracts | Fuel | Upgrades | Station
- Prices shown with trend arrow (↑↓) vs last visit
- Contract cards: route, cargo type, reward, deadline

## Interaction Patterns

### Confirmations
- Destructive or costly actions always require confirm dialog
- Hibernation: show what will be skipped + cost
- Large purchases: show remaining balance after

### Feedback
- KosmoCoins earned: number floats up in green (`+5,000`)
- Damage taken: red flash on ship sprite + number
- Fuel change: gauge animates smoothly
- Event resolution: brief animation before result screen

### Loading
- `YaGames.features.LoadingAPI.ready()` called after initial assets load
- Loading screen: animated ship flying through stars
- Asset bundles for non-critical content loaded lazily after first scene

## Accessibility
- Minimum font size: 14px (mobile), 16px (desktop)
- Color is never the only indicator — icons + text labels used alongside color
- Russian language throughout (localization: English TBD for Phase 2)
