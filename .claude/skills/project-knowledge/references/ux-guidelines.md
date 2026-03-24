---
name: UX Guidelines and Design System
description: User interface design principles, visual style, interaction patterns, and accessibility guidelines
type: reference
---

# UX Design System

## Visual Style

### Art Direction
- **Style:** Retro pixel art with steampunk-Russia aesthetic
- **Color Palette:** Muted military tones (olive, khaki, rust) with accent colors for UI
- **Typography:** Monospaced or military-style fonts for authenticity
- **Texture:** Grunge, wear, and tear elements for aged military equipment look

### Resolution and Scaling
- **Base Resolution:** 1920x1080 (16:9 aspect ratio)
- **Pixel Art Scale:** 64x64 pixels per grid cell
- **UI Scaling:** Responsive design for various screen sizes
- **Asset Export:** 1x, 2x, and 3x scales for high-DPI displays

### Color Scheme
- **Primary:** #8B4513 (Saddle Brown - wood/metal)
- **Secondary:** #556B2F (Dark Olive Green - military)
- **Accent:** #B22222 (Firebrick - danger/important)
- **Background:** #2F4F4F (Dark Slate Gray - moody)
- **Text:** #F5F5DC (Beige - readable contrast)
- **Success:** #228B22 (Forest Green)
- **Warning:** #FF8C00 (Dark Orange)
- **Error:** #DC143C (Crimson)

## Interface Components

### Grid Cells (Recon Scene)
- **Default State:** Dark gray with subtle texture
- **Revealed State:** Lighter background with number/icon
- **Enemy Cell:** Red border pulsing animation
- **Hover State:** Slight highlight/glow
- **Disabled State:** Desaturated, non-interactive

### Resource Display
- **Health:** Red cross icon + numeric value
- **Ammo:** Bullet icon + numeric value
- **Command Points:** Military star icon + numeric value
- **Position:** Fixed top bar, always visible
- **Updates:** Smooth animations for value changes

### Aiming Interface (Tactical Scene)
- **Aim Line:** Dashed white line with reflection points
- **Trajectory Preview:** Live update as mouse moves
- **Valid Shot:** Green line
- **Invalid Shot:** Red line (obstructed or no valid target)
- **Fire Button:** Prominent, tactical-style button

### Menu Systems
- **Main Menu:** Full-screen with large tactical buttons
- **Pause Menu:** Semi-transparent overlay
- **Settings:** Sliders for volume, toggle for effects
- **Upgrade Screen:** Card-based selection grid

## Interaction Patterns

### Input Methods
- **Primary:** Mouse (desktop) / Touch (mobile)
- **Grid Interaction:** Click to reveal, right-click for flags (future)
- **Aiming:** Click and drag for angle, release to fire
- **Menu Navigation:** Standard point-and-click

### Feedback Systems
- **Visual Feedback:** Button presses, state changes, transitions
- **Audio Feedback:** Distinct sounds for actions (click, reveal, shoot)
- **Haptic Feedback:** Vibration on mobile (where supported)
- **Text Feedback:** Tooltips for complex mechanics

### State Transitions
- **Scene Changes:** Cross-fade or tactical map wipe
- **Cell Reveal:** Flip animation or dissolve
- **Combat Start:** Zoom to tactical view
- **Victory/Defeat:** Dramatic screen overlay with statistics

## Accessibility

### Visual Accessibility
- **Color Blind Mode:** Alternative color schemes (protanopia, deuteranopia, tritanopia)
- **High Contrast Mode:** Enhanced contrast for low vision
- **Text Size:** Scalable UI text (minimum 16px equivalent)
- **Motion Reduction:** Option to reduce/disable animations

### Input Accessibility
- **Keyboard Navigation:** Full game control via keyboard (Tab, Enter, Space, Arrow keys)
- **Controller Support:** Gamepad compatibility (future)
- **Touch Targets:** Minimum 44x44px for touch interfaces
- **Timing Adjustments:** Option to extend turn timers (if implemented)

### Cognitive Accessibility
- **Clear Instructions:** Tutorial prompts with progressive disclosure
- **Consistent Patterns:** Predictable UI behavior across scenes
- **Error Prevention:** Confirmation dialogs for destructive actions
- **Progress Saving:** Automatic saves to reduce frustration

## Layout Principles

### Screen Hierarchy
1. **Primary Gameplay:** Center stage, largest area
2. **Resource Status:** Top bar, always visible
3. **Action Controls:** Bottom or side, context-sensitive
4. **Menu Overlays:** Full-screen when active

### Information Density
- **Recon Scene:** Sparse - focus on grid discovery
- **Tactical Scene:** Detailed - aiming interface and environment
- **Menus:** Balanced - clear options without clutter
- **Results Screens:** Data-rich but well-organized

### Responsive Design
- **Desktop (1080p+):** Full interface with side panels
- **Tablet (768p):** Compact but complete interface
- **Mobile (480p):** Streamlined, prioritized elements
- **Aspect Ratios:** 16:9 primary, support for 4:3 and 18:9

## Animation Guidelines

### Purposeful Motion
- **Functional:** Communicates state changes, relationships
- **Delightful:** Enhances immersion without distracting
- **Performant:** 60 FPS target, optimized for web

### Timing Curves
- **Standard:** Ease-out for most UI animations (0.2s)
- **Emphasis:** Ease-in-out for important transitions (0.3s)
- **Instant:** Immediate feedback for critical actions

### Animation Types
- **Transitions:** Scene changes, panel slides
- **Micro-interactions:** Button presses, hover states
- **Gameplay:** Cell reveals, bullet trajectories, enemy reactions
- **Feedback:** Success/error states, progress indicators

## Iconography

### Style
- **Pixel Art:** Consistent with game aesthetic
- **Clarity:** Recognizable at small sizes (24x24px min)
- **Consistency:** Same stroke weight, perspective

### Icon Set
- **Resources:** Health cross, bullet, command star
- **Actions:** Flag, shovel, medkit, binoculars
- **Status:** Victory, defeat, pause, settings
- **Enemies:** Infantry, sniper, machine gunner, officer

## Sound Design Integration

### UI Sounds
- **Clicks:** Subtle mechanical sounds
- **Hovers:** Light confirmation tone
- **Transitions:** Scene change swoosh
- **Notifications:** Achievement unlock fanfare

### Audio-Visual Sync
- **Button Press:** Sound plays on down, animation on up
- **Cell Reveal:** Sound matches animation completion
- **Combat:** Shot sound synchronized with visual impact
- **Menu:** Audio feedback for all navigational actions

## Testing and Validation

### Usability Testing
- **First-time User Flow:** Can players understand core mechanics?
- **Efficiency:** Can experienced players navigate quickly?
- **Error Rate:** How often do users make mistakes?
- **Satisfaction:** Subjective enjoyment of interface

### A/B Testing (Future)
- **Button Placement:** Optimal locations for common actions
- **Color Schemes:** Which palette improves engagement?
- **Tutorial Methods:** Different approaches to onboarding
- **Feedback Styles:** Various ways to communicate game state

### Platform Considerations
- **Yandex.Games:** Ad placement integration, platform UI guidelines
- **Mobile Web:** Touch optimization, performance constraints
- **Desktop:** Precision mouse controls, keyboard shortcuts
- **Cross-platform:** Consistent experience across devices