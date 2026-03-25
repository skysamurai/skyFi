# SkyFi — Полный план разработки

**Последнее обновление:** 2026-03-25
**Текущая фаза:** Phase 1 — MVP
**Текущая фича:** Onboarding — Wave 4 (Task 7: Pre-deploy QA)

---

## Легенда

```
✅ Готово
🔄 В процессе
⏸ Спека готова, реализация не начата
⬜ Не начато
```

---

## ИНФРАСТРУКТУРА ✅

- ✅ Cocos Creator проект (`game/`) — Empty 2D, TypeScript
- ✅ Структура папок (`assets/scripts/`, `scenes/`, `prefabs/`, `resources/`)
- ✅ TypeScript + ESLint + Jest (ts-jest)
- ✅ Pre-commit хуки (gitleaks + lint-staged)
- ✅ GitHub Actions CI (typecheck + lint + tests)
- ✅ `.gitignore`, `.env.example`
- ✅ Базовые типы (`Types.ts`) и математика (`GameMath.ts`)
- ✅ Git: `main` + `dev`, репозиторий на GitHub

---

## PHASE 1 — MVP: Запуск на Yandex Games

**Цель:** Полноценная соло-игра с монетизацией. Полный loop: старт → корабль → полёт → торговля → повтор.

**Exit criteria:**
- Полный игровой loop работает
- Rewarded ads интегрированы
- Cloud save сохраняется между сессиями
- Проходит модерацию Yandex Games
- Стабильно 30+ FPS на среднем мобильном

---

### 1. Onboarding & Character Creation 🔄

**Спека:** `work/features/onboarding/user-spec.md` + `tech-spec.md`
**Задачи:** `work/features/onboarding/tasks/`

#### Wave 1 (параллельно) ✅
- ✅ **Task 1** — Types & NameValidator
  - Добавить `name`, `gender`, `GenderType`, `ValidationResult`, `OnboardingState`, `OnboardingScreenConfig`, `BALANCE_MIN`, `BALANCE_MAX` в Types.ts
  - Создать `NameValidator.ts` — `validateName()` с полной валидацией
  - 13 unit-тестов ✅

- ✅ **Task 2** — SaveManager
  - Plain TypeScript синглтон, инжектируемый storage
  - `hasPlayerData()`, `hasPartialPlayerData()`, `save`, `load`, `clear`
  - 9 unit-тестов ✅

- ✅ **Task 3** — generateStartingBalance
  - Добавить в GameMath.ts
  - 2 теста: диапазон 800K–2M, целое число ✅

#### Wave 2 (параллельно) ✅
- ✅ **Task 4** — OnboardingManager + Onboarding.scene (TypeScript)
  - 4-экранная визуальная новелла в одной сцене
  - Typewriter-эффект, skip, roll баланса на Screen 3
  - 5 unit-тестов для `_ensureBalance()` ✅
  - ⏸ Создать Onboarding.scene в Cocos Editor (вручную)

- ✅ **Task 5** — CharacterCreationController + CharacterCreation.scene (TypeScript)
  - Выбор пола (силуэт + SpriteFrame), ввод имени, emoji blocking
  - Disabled confirm + inline hint
  - Сохранение PlayerData через SaveManager ✅
  - ⏸ Создать CharacterCreation.scene в Cocos Editor (вручную)

#### Wave 3 ✅
- ✅ **Task 6** — BootController
  - Boot.scene routing: полный save → MainMenu, частичный → CharacterCreation, нет → Onboarding ✅
  - ⏸ Установить Boot.scene как Launch Scene (вручную в Cocos Editor)

#### Wave 4 🔄
- 🔄 **Task 7** — Pre-deploy QA ← СЕЙЧАС
  - Автотесты + ручной чеклист + QA отчёт

---

### 2. Ship Market ⬜

**Зависит от:** Onboarding (#1)

#### Подготовка данных ⬜
- ⬜ Создать `game/assets/resources/configs/ships.json` — 5 кораблей
  - Поля: id, name, price, speed, tankVolume, fuelConsumption, tractionSlots, hasAutopilot, armorRating, cargoSlots, description
  - Корабли от дешёвого (нет автопилота, мало слотов) до дорогого

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/economy/ShipMarket.ts`
  - Загрузка `ships.json` через Cocos Resources
  - `getAvailableShips(): ShipConfig[]`
  - `canAfford(ship, balance): boolean`
  - `purchaseShip(ship, playerData): PlayerData`
- ⬜ Добавить `ShipConfig` интерфейс в Types.ts
- ⬜ Добавить `ship: ShipConfig | null` в PlayerData
- ⬜ Unit-тесты: `canAfford`, `purchaseShip` — списание баланса, установка корабля

#### UI ⬜
- ⬜ Создать `ShipMarket.scene` в Cocos Editor
- ⬜ `game/assets/scripts/ui/ShipMarketController.ts`
  - Список карточек кораблей (scroll view)
  - Карточка: спрайт, имя, характеристики, цена, кнопка "Купить"
  - Кнопка неактивна если не хватает денег
  - Показ текущего баланса
  - После покупки → переход на экран модулей

---

### 3. Module System ⬜

**Зависит от:** Ship Market (#2)

#### Данные ⬜
- ⬜ Создать `game/assets/resources/configs/modules.json` — 11 типов модулей
  - Поля: id, name, type, slotsCost, price, description, effect
- ⬜ Добавить `ModuleConfig` интерфейс в Types.ts

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/ship/ModuleSystem.ts`
  - `getAvailableModules(): ModuleConfig[]`
  - `canEquip(module, ship): boolean` — проверка тяги
  - `equipModule(module, playerData): PlayerData`
  - `unequipModule(moduleId, playerData): PlayerData`
  - `getUsedSlots(playerData): number`
  - `canLaunch(playerData): boolean` — traction не превышена
- ⬜ Unit-тесты:
  - Traction overflow blocks launch
  - Speed penalty: −5% per slot
  - Fuel penalty: +8% per slot
  - Equip/unequip roundtrip

#### UI ⬜
- ⬜ Создать `ModuleShop.scene` или добавить tab в ShipMarket
- ⬜ `ModuleShopController.ts`
  - Сетка модулей с иконками
  - Слоты тяги: визуальный индикатор заполненности
  - Блокировка "Взлёт" при переполнении
  - Кнопка "В путь" → Star Map

---

### 4. Star Map — Sector 1 ⬜

**Зависит от:** Module System (#3)

#### Данные ⬜
- ⬜ Создать `game/assets/resources/configs/planets.json` — 5 планет (Земля, Луна, Марс, Меркурий, Венера)
  - Поля: id, name, x, y, primaryResource, requiredModules[], fuelPrice, tradePriceMultiplier, description
- ⬜ Добавить `PlanetConfig` интерфейс в Types.ts (обновить существующий)

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/map/RouteCalculator.ts`
  - `calculateRoute(from, to, planets): RouteInfo` — использует GameMath.calculateDistance
  - `estimateFuelCost(route, ship): number`
  - `canReach(route, ship): boolean` — хватает ли топлива
  - `checkAccessRequirements(planet, playerData): AccessResult` — нужные модули
- ⬜ Unit-тесты: расчёт маршрута, проверка доступа, оценка топлива

#### UI ⬜
- ⬜ Создать `StarMap.scene` в Cocos Editor
- ⬜ `game/assets/scripts/map/StarMapController.ts`
  - 2D карта с 5 планетами на позициях из config
  - Линии маршрутов между планетами
  - Тап на планету → информация + кнопка "Лететь"
  - HUD: текущее топливо, баланс
  - Блокировка планет без нужных модулей (иконка замка)
  - Базовый Autopilot hint: расстояние + расход топлива

---

### 5. Real-time Travel ⬜

**Зависит от:** Star Map (#4)

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/travel/TravelController.ts`
  - Состояния: IDLE, TRAVELING, PAUSED, ARRIVED
  - `startTravel(from, to, playerData)`
  - `update(dt)` — движение корабля, сжигание топлива
  - `cancelTravel()` — вернуться на карту
  - `onArrival()` → загрузить Planet/Station screen
- ⬜ Добавить `TravelState` в Types.ts
- ⬜ Unit-тесты: сжигание топлива, минимальное время (30 сек), состояния машины

#### UI ⬜
- ⬜ `Travel.scene` в Cocos Editor — анимированный корабль на фоне космоса
- ⬜ HUD: полоска топлива, время до прилёта, баланс, кнопка "Отмена"
- ⬜ Анимация движения корабля по маршруту

---

### 6. In-flight Gameplay ⬜

**Зависит от:** Real-time Travel (#5)

#### Мини-игры (5 типов) ⬜
- ⬜ Создать `game/assets/scripts/travel/MiniGameController.ts`
  - Менеджер мини-игр: выбор по контексту зоны, запуск, завершение
- ⬜ **Scanner** (астероидный пояс): tap объекты до истечения времени → бонус/промах
- ⬜ **Engine Calibration** (туманность): мини-паззл → −15% расход или без эффекта
- ⬜ **Asteroid Dodge** (опасная зона): уклонение от летящих объектов → бонус/урон
- ⬜ **Signal Intercept** (любая зона): расшифровка сигнала → intel о ценах/пиратах
- ⬜ **Reactor Control** (дальний маршрут): баланс ползунка → скорость или перегрев

#### Thrust Slider ⬜
- ⬜ Добавить слайдер скорость/топливо в Travel HUD
  - Высокая скорость → быстрее, больше расход
  - Низкая скорость → медленнее, меньше расход

---

### 7. Hibernation Capsule ⬜

**Зависит от:** Real-time Travel (#5)

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/travel/HibernationSystem.ts`
  - `enterHibernation(playerData, method: 'ad' | 'coins')`
  - Пропуск событий во время гибернации
  - Аварийное пробуждение при критическом событии
- ⬜ Интеграция с Yandex SDK (rewarded ad)
- ⬜ Unit-тесты: cost calculation, event skip logic

#### UI ⬜
- ⬜ Кнопка "Гибернация" в Travel HUD
- ⬜ Диалог выбора: реклама / KosmoCoins
- ⬜ Предупреждение о пропуске событий
- ⬜ Анимация сна / пробуждения

---

### 8. Random Events System ⬜

**Зависит от:** Real-time Travel (#5)

#### Данные ⬜
- ⬜ Создать `game/assets/resources/configs/events.json` — 8+ типов событий
  - Поля: id, type (positive/negative/neutral), probability, requiredZone, decisions[], outcomes

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/events/EventSystem.ts`
  - `scheduleEvents(route): EventSchedule` — вероятностное расписание
  - `triggerEvent(eventId, playerData): EventOutcome`
  - `applyOutcome(outcome, playerData): PlayerData`
- ⬜ Создать `game/assets/scripts/events/EventResolver.ts`
  - Обработка каждого типа события
  - Пираты: pay/flee/fight логика
  - Зараза: проверка медблока
  - Пробой корпуса: расчёт утечки
- ⬜ Unit-тесты: вероятности, outcomes, применение к PlayerData

#### UI ⬜
- ⬜ Карточка события: иллюстрация, текст, 2–3 кнопки решений
- ⬜ Результат решения: анимация + текст исхода
- ⬜ Система лицензий-наград (редкие лицензии от событий)

---

### 9. Planet / Station Screen ⬜

**Зависит от:** Travel (#5)

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/economy/PriceEngine.ts`
  - Динамические цены (флуктуация без мультиплеера)
  - `getCurrentPrice(planetId, resourceId): number`
  - `updatePrices()` — периодическое обновление
- ⬜ Unit-тесты: price fluctuation в допустимом диапазоне

#### UI ⬜
- ⬜ `Station.scene` с 4 табами
- ⬜ **Trade tab** — купить/продать ресурсы, текущие цены
- ⬜ **Contracts tab** — список контрактов (см. фичу #10)
- ⬜ **Fuel tab** — заправка (цена из config планеты)
- ⬜ **Upgrades tab** — купить/снять модули

---

### 10. Contract System ⬜

**Зависит от:** Planet Screen (#9)

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/economy/ContractSystem.ts`
  - Генерация контрактов: маршрут, груз, дедлайн, оплата
  - `acceptContract(contractId, playerData): PlayerData`
  - `completeContract(contractId, playerData): PlayerData` — зачисление оплаты + репутация
  - `failContract(contractId, playerData): PlayerData` — штраф + репутация
- ⬜ Unit-тесты: генерация, принятие, завершение, штраф

#### UI ⬜
- ⬜ Список контрактов: маршрут, груз, пayout, дедлайн
- ⬜ Активные контракты в HUD (счётчик)
- ⬜ Уведомление при провале дедлайна

---

### 11. Resource Trading ⬜

**Зависит от:** Planet Screen (#9)

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/economy/TradeSystem.ts`
  - `buyResource(planetId, resourceId, qty, playerData): PlayerData`
  - `sellResource(planetId, resourceId, qty, playerData): PlayerData`
  - Проверки: хватает денег, хватает слотов груза
- ⬜ Unit-тесты: buy/sell, insufficient funds, cargo overflow

#### UI ⬜
- ⬜ Trade tab в Station.scene: количество, цена за единицу, итого
- ⬜ Текущий груз в HUD: занятые / доступные слоты

---

### 12. Basic Autopilot ⬜

**Зависит от:** Star Map (#4)

#### Бизнес-логика ⬜
- ⬜ Создать `game/assets/scripts/ship/AutopilotBasic.ts`
  - `analyzeRoute(from, to, playerData): AutopilotAdvice`
  - Показывает: расстояние, расход топлива, хватает ли бака, промежуточные заправки
  - Не автолетит — только советует
- ⬜ Unit-тесты: advice при достаточном/недостаточном топливе

#### UI ⬜
- ⬜ Панель autopilot на Star Map: советы текстом
- ⬜ Предупреждение красным при нехватке топлива

---

### 13. Yandex Games SDK Integration ⬜

#### Базовая интеграция ⬜
- ⬜ Создать `game/assets/scripts/managers/YandexSDKManager.ts`
  - `init(): Promise<void>` — `YaGames.init()`
  - `notifyReady()` — `features.LoadingAPI.ready()`
  - Мок для локальной разработки (без SDK)

#### Cloud Save ⬜
- ⬜ Интегрировать `playerStorage` в SaveManager
  - Dev: localStorage
  - Production: `ysdk.getPlayer().setData()` / `getData()`
  - Миграция: если есть localStorage сейв → перенести в cloud при первом SDK init

#### Rewarded Ads ⬜
- ⬜ `showRewardedAd(onRewarded, onClosed): Promise<void>`
  - Места: гибернация, контракт x2, аварийный вызов, отмена события, заправка

#### Leaderboards ⬜
- ⬜ `submitScore(leaderboardId, score): Promise<void>`
  - 5 таблиц: richest, traders, haulers, station_empires, most_dangerous

#### Boot интеграция ⬜
- ⬜ Boot.scene: SDK init → SaveManager load → маршрутизация
- ⬜ `features.LoadingAPI.ready()` вызывается после загрузки всех assets

---

### 14. Save System ⬜

**Частично входит в Onboarding (#1) и Yandex SDK (#13)**

- ⬜ Расширить SaveManager: авто-сохранение после каждого major action
  - Покупка корабля/модуля
  - Принятие/завершение контракта
  - Прибытие на планету
  - Изменение баланса
- ⬜ Схема миграции: версионирование сохранений (`saveVersion` поле)
- ⬜ Unit-тесты: авто-сохранение срабатывает в нужных точках

---

### 15. Adaptive UI (Desktop + Mobile) ⬜

- ⬜ Настроить Cocos Creator Widget компоненты для всех ключевых экранов
- ⬜ Touch-optimized: tap target ≥ 44px для всех кнопок
- ⬜ Swipe для панорамирования Star Map
- ⬜ Bottom-anchored navigation на мобильном
- ⬜ Тест на portrait + landscape
- ⬜ Проверить 30+ FPS на среднем Android (Chrome)

---

### Финал Phase 1 ⬜

- ⬜ Финальный QA: полный игровой loop (старт → корабль → полёт → торговля → повтор)
- ⬜ Проверить checklist Yandex Games compliance (`deployment.md`)
- ⬜ Сборка `web-mobile` build
- ⬜ Upload в Yandex Games Developer Console
- ⬜ Заполнить метаданные: описание, скриншоты, категории, возраст
- ⬜ Отправить на модерацию

---

## PHASE 2 — Stations & Economy

**Зависит от:** Phase 1 MVP запущен и работает

### 16. Full Star Map (3 Sectors, 10 Planets) ⬜
- ⬜ Добавить 5 планет в planets.json (Юпитер, Сатурн, Уран, Нептун, Солнце)
- ⬜ Система секторов: unlock прогрессом
- ⬜ Порталы для прыжков между секторами
- ⬜ Расширить StarMapController для 3 секторов

### 17. Fuel Channel Passes ⬜
- ⬜ Данные: каналы в planets.json (или отдельный channels.json)
- ⬜ `ChannelPassSystem.ts`: проверка пропуска, покупка, расчёт маршрута в обход
- ⬜ UI: индикатор каналов на карте, покупка пропуска

### 18. Space Stations ⬜
- ⬜ Данные: stations.json (позиции, уровни, цены апгрейда)
- ⬜ `StationSystem.ts`: покупка, апгрейды L1–L5, пассивный доход, налог
- ⬜ NPC трафик для генерации дохода в соло
- ⬜ UI: покупка станции на карте, экран апгрейда

### 19. Leaderboards ⬜
- ⬜ Submission после каждого изменения score (баланс, контракты, объём торговли)
- ⬜ UI: экран лидерборда с 5 табами

### 20. IAP — KosmoCoins & Premium ⬜
- ⬜ Интегрировать Yandex Payments в YandexSDKManager
- ⬜ Продукты: KosmoCoins пакеты (S/M/L/XL), VIP, Autopilot Pro, Station Pack
- ⬜ UI: магазин IAP

### 21. Autopilot Pro ⬜
- ⬜ `AutopilotPro.ts`: Dijkstra с весами (топливо + каналы + порталы + риск)
- ⬜ Автономные рейсы (offline): очередь заданий, выполнение пока игрок офлайн
- ⬜ IAP gate: доступен только после покупки

### 22. Crew System ⬜
- ⬜ Данные: crew types (Navigator, Engineer, Trader) в configs
- ⬜ `CrewSystem.ts`: найм, опыт, левел-ап, бонусы
- ⬜ UI: экран экипажа, найм в порту

### 23. Cargo Insurance ⬜
- ⬜ `InsuranceSystem.ts`: страховка до вылета, выплата при потере
- ⬜ UI: чекбокс страховки перед вылетом, диалог при потере

### 24. Crafting (Basic) ⬜
- ⬜ Рецепты в configs
- ⬜ `CraftingSystem.ts`: комбинирование ресурсов на планете
- ⬜ UI: экран крафтинга в Station

### 25. Reputation System ⬜
- ⬜ Репутация per-planet в PlayerData
- ⬜ `ReputationSystem.ts`: начисление/снижение после контрактов/событий
- ⬜ UI: шкала репутации на экране планеты, скидки при высокой репутации

---

## PHASE 3 — Multiplayer

**Требует:** backend (Node.js + PostgreSQL + Colyseus)

### 26. Backend Setup ⬜
- ⬜ Node.js сервер (Express + Colyseus)
- ⬜ PostgreSQL: схема (players, markets, stations, transactions)
- ⬜ Docker Compose для local dev
- ⬜ GitHub Actions: deploy pipeline

### 27. Shared Market ⬜
- ⬜ Цены из БД, обновляются от действий игроков
- ⬜ WebSocket: real-time sync цен

### 28. Player-to-Player Trading ⬜
- ⬜ Auction house: выставить ордер, принять ордер
- ⬜ Безопасная транзакция через сервер

### 29. PvP Zones & Piracy ⬜
- ⬜ Designated PvP секторы на карте
- ⬜ Атака конвоя: cargo shield, bounty system
- ⬜ Без принудительного PvP вне зон

### 30. Corporations / Guilds ⬜
- ⬜ Создание, вступление, казна, склад
- ⬜ Corp leaderboard

---

## PHASE 4 — Empire Wars

### 31. Station Capture (PvP) ⬜
- ⬜ Рейд на станцию: туррели, защитники
- ⬜ Захват на ограниченный период

### 32. Sector Control ⬜
- ⬜ Контроль всего сектора corp
- ⬜ Toll prices на каналы, еженедельный сброс

### 33. Black Market ⬜
- ⬜ Нелегальная торговля, reputation gate
- ⬜ Уникальные товары

### 34. Hidden Planets & Anomalies ⬜
- ⬜ Unlock через условия, first-discoverer bonus
- ⬜ Артефакты в аномалиях

### 35. Seasonal Events ⬜
- ⬜ Ежемесячные ивенты: экономические, картографические
- ⬜ Уникальные контракты и награды

---

## ТЕКУЩЕЕ СОСТОЯНИЕ

```
[Phase 1]
 ✅ Инфраструктура
 🔄 1. Onboarding       ← ЗДЕСЬ (Waves 1–3 ✅, Wave 4 QA)
    ✅ Wave 1: Types, NameValidator, SaveManager, generateStartingBalance (40 тестов)
    ✅ Wave 2: OnboardingManager, CharacterCreationController (TypeScript)
    ✅ Wave 3: BootController
    🔄 Wave 4: Pre-deploy QA
    ⏸ Сцены в Cocos Editor (Onboarding.scene, CharacterCreation.scene, Boot.scene Launch)
 ⬜ 2. Ship Market
 ⬜ 3. Module System
 ⬜ 4. Star Map
 ⬜ 5. Real-time Travel
 ⬜ 6. In-flight Gameplay
 ⬜ 7. Hibernation Capsule
 ⬜ 8. Random Events
 ⬜ 9. Planet Screen
 ⬜ 10. Contract System
 ⬜ 11. Resource Trading
 ⬜ 12. Basic Autopilot
 ⬜ 13. Yandex SDK
 ⬜ 14. Save System
 ⬜ 15. Adaptive UI
```

---

## ФАЙЛЫ ПРОЕКТА

```
work/
  PLAN.md                          ← этот файл
  backlog/
    features.md                    ← 34 фичи с приоритетами
    roadmap.md                     ← 4 фазы с exit criteria
  features/
    onboarding/
      user-spec.md                 ✅
      tech-spec.md                 ✅
      decisions.md
      tasks/
        task-1.md  (Types+NameValidator)     ✅
        task-2.md  (SaveManager)             ✅
        task-3.md  (generateStartingBalance) ✅
        task-4.md  (OnboardingManager)       ✅ (TS) / ⏸ (scene)
        task-5.md  (CharacterCreation)       ✅ (TS) / ⏸ (scene)
        task-6.md  (BootController)          ✅
        task-7.md  (Pre-deploy QA)           ⏸
docs/
  CONCEPT.md                       ✅ v0.4
game/
  assets/
    scripts/
      utils/
        Types.ts                   ✅ (расширяется в Task 1)
        GameMath.ts                ✅ (расширяется в Task 3)
      managers/                    ← SaveManager, OnboardingManager, BootController
      ui/                          ← CharacterCreationController
      economy/                     ← ShipMarket, ContractSystem, TradeSystem...
      ship/                        ← ModuleSystem, AutopilotBasic...
      map/                         ← RouteCalculator, StarMapController...
      travel/                      ← TravelController, MiniGameController...
      events/                      ← EventSystem, EventResolver...
    scenes/                        ← Boot, Onboarding, CharacterCreation, ShipMarket...
    resources/
      configs/                     ← ships.json, modules.json, planets.json, events.json
```
