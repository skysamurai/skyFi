---
name: Deployment and Operations
description: Deployment platform, environments, CI/CD pipeline, monitoring, and operational procedures
type: reference
---

# Deployment Strategy

## Platform

### Primary Platform: Yandex.Games
- **Type:** Browser-based HTML5 game hosted on Yandex platform
- **URL Format:** `https://yandex.ru/games/app/<app_id>`
- **Deployment Method:** Manual upload via Yandex.Games Developer Console
- **Build Output:** Web (HTML5) export from Cocos Creator

### Secondary Distribution (Future)
- **itch.io:** Web build distribution for broader audience
- **Game Jolt:** Alternative web gaming platform
- **Self-hosted:** Optional standalone web deployment

## Deployment Triggers

### Manual Deployment Process
1. **Development:** Feature complete on `develop` branch
2. **Testing:** QA passes on local build
3. **Version Bump:** Update version in `project.json`
4. **Build:** Export Web build from Cocos Creator
5. **Archive:** Create ZIP of build output
6. **Upload:** Manual upload to Yandex.Games Console
7. **Submission:** Fill metadata, submit for moderation
8. **Release:** Publish after moderation approval

### Automated CI/CD (Future)
- **Trigger:** Merge to `main` branch
- **Build:** GitHub Actions runs Cocos Creator build
- **Test:** Automated test suite execution
- **Archive:** Create deployment package
- **Upload:** API-based deployment to Yandex.Games (if supported)

## Environments

### Development Environment
- **Purpose:** Local development and testing
- **Build:** Cocos Creator Editor preview mode
- **SDK:** Mock Yandex SDK for offline development
- **Storage:** localStorage for save data
- **Access:** Localhost only

### Testing Environment
- **Purpose:** Pre-submission validation
- **Build:** Production Web export
- **SDK:** Yandex SDK test mode
- **Storage:** Test Yandex account storage
- **Access:** Local or temporary hosting

### Production Environment
- **Purpose:** Live game on Yandex.Games
- **Build:** Optimized production Web export
- **SDK:** Full Yandex SDK integration
- **Storage:** Yandex playerStorage API
- **Access:** Public via Yandex.Games platform

## Environment Configuration

### Build Configuration
```json
// Cocos Creator build settings
{
  "platform": "web-mobile",
  "buildPath": "build/web-mobile",
  "md5Cache": true,
  "encryptJs": true,
  "inlineSpriteFrames": true,
  "mergeStartScene": false,
  "optimizeHotUpdate": false,
  "orientation": "landscape"
}
```

### Yandex SDK Configuration
```javascript
// SDK initialization
YaGames.init().then(ysdk => {
  window.ysdk = ysdk;
  ysdk.features.LoadingAPI?.ready();
  // Game initialization continues...
});
```

### Environment Variables
- **NODE_ENV:** `development` | `production`
- **YANDEX_SDK_MODE:** `mock` | `test` | `production`
- **ASSET_PATH:** CDN or local asset path
- **ANALYTICS_KEY:** Yandex.Metrica tracking ID (future)

## Deployment Artifacts

### Required Files for Yandex.Games
```
game-archive.zip/
├── index.html          # Main entry point (Cocos Creator generated)
├── style.css           # Styles
├── main.js             # Game code bundle
├── assets/             # Game assets (textures, audio, configs)
│   ├── main.xxxxx.js   # Asset bundles
│   └── res/            # Resources
├── templates/          # HTML templates
└── project.json        # Cocos Creator project config
```

### Size Limitations
- **Total Package:** ≤ 200MB recommended (Yandex.Games limit)
- **Initial Load:** ≤ 30MB for first-time players
- **Asset Optimization:** Texture compression, audio downsampling
- **Code Splitting:** Separate bundles for initial load vs. later content

## CI/CD Pipeline

### Current Manual Process
1. **Local Build:** Cocos Creator → Web export
2. **Validation:** Manual testing of built game
3. **Archiving:** ZIP creation with correct structure
4. **Console Upload:** Manual upload to Yandex.Games Developer Console
5. **Metadata Entry:** Fill game details, screenshots, description
6. **Submission:** Submit for moderation (24-72 hour review)
7. **Publication:** Manual publish after approval

### Future Automation Goals
- **GitHub Actions:** Automated build on tag creation
- **Automated Testing:** Playwright tests for critical paths
- **Deployment Script:** Python script for Yandex API upload
- **Rollback Procedure:** Version management in Yandex Console

## Monitoring and Analytics

### Yandex.Games Built-in Analytics
- **Player Metrics:** DAU/MAU, session length, retention
- **Performance:** Load times, crash reports
- **Monetization:** Ad views, CTR, revenue
- **Platform Data:** Device types, browser versions

### Custom Analytics (Future)
- **Gameplay Events:** Level starts, completions, failures
- **Resource Tracking:** Average ammo usage, command point expenditure
- **Achievement Progress:** Unlock rates, completion percentages
- **Bug Reporting:** Client-side error logging

### Performance Monitoring
- **Frame Rate:** Target 60 FPS on mid-range devices
- **Load Times:** Initial load < 10 seconds on 3G
- **Memory Usage:** Monitor for memory leaks
- **Asset Loading:** Streaming efficiency

## Rollback and Recovery

### Version Management
- **Version Format:** `v1.0.0` (semantic versioning)
- **Backup Strategy:** Archive each submitted build
- **Rollback Process:** Re-upload previous approved version
- **Data Migration:** Forward compatibility for save data

### Emergency Procedures
1. **Critical Bug:** Hotfix branch → quick testing → expedited moderation
2. **Platform Issue:** Contact Yandex.Games support
3. **Data Loss:** Player storage backup/restore procedures
4. **Performance Regression:** Rollback to previous stable version

## Platform Compliance

### Yandex.Games Requirements
- **SDK Integration:** Proper initialization and lifecycle management
- **Loading Screens:** Required loading API calls
- **Advertising:** Proper ad placement and frequency caps
- **Content Guidelines:** Age-appropriate content, no prohibited material
- **Technical Requirements:** File structure, size limits, performance

### Submission Checklist
- [ ] Game passes Yandex moderation guidelines
- [ ] All required SDK methods implemented
- [ ] Loading screens properly integrated
- [ ] No critical bugs or crashes
- [ ] Appropriate content rating
- [ ] Metadata complete (description, screenshots, categories)
- [ ] Build optimized for web performance