---
name: Development Patterns and Workflows
description: Git workflow, testing practices, code patterns, and business rules
type: reference
---

# Development Patterns

## Git Workflow

### Branch Structure
- **main:** Production-ready code, deployable to Yandex.Games
- **develop:** Integration branch for feature development
- **feature/***: New functionality (e.g., `feature/ricochet-physics`)
- **hotfix/***: Critical production fixes
- **release/***: Version preparation and testing

### Branch Decision Criteria
- **Feature branches:** Any new gameplay mechanic, UI component, or system enhancement
- **Hotfix branches:** Critical bugs affecting gameplay or platform compliance
- **Release branches:** When preparing for Yandex.Games submission
- **Direct commits to develop:** Minor documentation or config changes only

### Commit Guidelines
- **Format:** Conventional Commits (feat:, fix:, chore:, docs:, test:)
- **Scope:** Include affected component (e.g., `feat(recon): add grid generation`)
- **Message:** Descriptive, explains "why" not just "what"
- **Example:** `feat(tactical): implement basic ricochet physics for MVP`

### Pull Request Process
1. **Branch:** Create from `develop`
2. **Development:** Complete feature with tests
3. **Review:** Open PR against `develop` with:
   - Description of changes
   - Testing instructions
   - Screenshots/videos for visual changes
4. **Merge:** After approval, squash merge to keep history clean
5. **Delete:** Remove feature branch after merge

## Testing Requirements

### Per Branch Requirements
- **Feature branches:** Unit tests for new logic, integration tests for systems
- **Hotfix branches:** Regression tests for the fix
- **Release branches:** Full end-to-end testing, Yandex SDK integration tests

### Test Types
- **Unit Tests:** Individual component logic (GridGenerator, RicochetPhysics)
- **Integration Tests:** Scene transitions, manager interactions
- **UI Tests:** Button interactions, screen transitions
- **Platform Tests:** Yandex SDK integration, save/load functionality

### Testing Tools
- **Test Framework:** Jest (compatible with Cocos Creator)
- **Mocking:** Jest mocks for Yandex SDK and external dependencies
- **Coverage:** Minimum 70% for critical path components
- **CI Integration:** GitHub Actions for automated test runs

## Security Gates

### Pre-commit Hooks
- **Type Checking:** TypeScript compilation without errors
- **Linting:** ESLint with Cocos Creator rules
- **Code Formatting:** Prettier consistent formatting
- **Secret Detection:** Prevent accidental secret commits

### Pre-push Requirements
- **All Tests Pass:** Unit and integration test suites
- **Build Successful:** Cocos Creator build completes without errors
- **Asset Validation:** Texture sizes optimized, audio formats correct

### Production Deployment Checks
- **Yandex SDK Compliance:** All required SDK calls implemented
- **Asset Size Limits:** Total package within Yandex.Games limits
- **Performance Metrics:** Frame rate targets met on target devices
- **Platform Review Checklist:** All Yandex.Games requirements satisfied

## Code Patterns

### Design Patterns (To be filled during development)
- **Singleton:** For manager classes (GameManager, ResourceManager)
- **Component:** Cocos Creator entity-component architecture
- **Observer:** Event system for loose coupling
- **State Machine:** Game state management
- **Factory:** Object creation (enemies, obstacles, cells)

### Naming Conventions
- **Classes:** PascalCase (GameManager, ReconController)
- **Methods/Functions:** camelCase (calculateRicochet, generateGrid)
- **Variables:** camelCase (playerHealth, commandPoints)
- **Constants:** UPPER_SNAKE_CASE (MAX_GRID_SIZE, DEFAULT_AMMO)
- **Interfaces/Types:** PascalCase with "I" prefix or "Type" suffix (IPlayerData, EnemyType)

### File Organization
- **One component per file:** Follows Cocos Creator convention
- **Related files grouped:** All recon scene scripts in `/scripts/recon/`
- **Assets by type:** Textures, audio, configs in separate directories
- **Test files colocated:** `*.test.ts` alongside source files

## Business Rules

### Gameplay Rules (To be validated during development)
- **Resource Limits:** Maximum values and regeneration rules
- **Difficulty Scaling:** Enemy count and type progression per level
- **Achievement Criteria:** Specific conditions for unlock
- **Upgrade Effects:** Numerical impact of each enhancement
- **Scoring System:** Points calculation for leaderboards

### Platform Compliance Rules
- **Yandex.Games Requirements:** SDK initialization, loading screens, ad placements
- **Performance Standards:** Target 60 FPS on mid-range devices
- **Accessibility:** Color contrast, font sizes, input methods
- **Localization:** Russian language support (future: English expansion)

### Monetization Rules (Future)
- **Ad Frequency:** Maximum ads per session, placement rules
- **IAP Pricing:** Virtual currency pricing if implemented
- **Reward Systems:** Ad reward balancing

---

*Note: Code patterns and business rules sections will be filled during development as specific implementations emerge and patterns are established.*