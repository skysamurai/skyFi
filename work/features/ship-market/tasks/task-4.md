---
status: planned
depends_on: [1, 2, 3]
wave: 2
skills: [code-writing]
verify: manual
reviewers: [code-reviewer]
---

# Task 4: ShipMarketController + ShipMarket.scene

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Создать два Cocos Component: `ShipMarketController` (список лотов, хоп) и `ShipDetailController` (детализация, покупка). Создать `ShipMarket.scene` в Cocos Editor с двумя панелями. Переход из CharacterCreation → ShipMarket добавить в `CharacterCreationController`.

## What to do

### 1. MarketSessionData (статический transfer object)

Создать `game/assets/scripts/utils/MarketSessionData.ts`:
```typescript
export class MarketSessionData {
  static lots: ShipLot[] = [];
  static hopCount: number = 0;
  static clear(): void { MarketSessionData.lots = []; MarketSessionData.hopCount = 0; }
}
```

### 2. ShipMarketController.ts

Создать `game/assets/scripts/ui/ShipMarketController.ts` (extends Component):

**@property fields:**
- `cardNodes: Node[]` (3 элемента) — корневые узлы карточек
- `hopButton: Button`
- `hopCostLabel: Label`
- `marketListPanel: Node`
- `detailPanel: Node`
- `detailController: ShipDetailController`

**Methods:**
- `onLoad()`:
  - Загрузить `ships.json` через `resources.load('configs/ships', JsonAsset, callback)`
  - Вызвать `ShipMarket.generateLots(configs, playerData.balance)`
  - Сохранить в `MarketSessionData.lots`
  - Вызвать `_renderLots()`
- `_renderLots()` — заполнить 3 карточки данными из `MarketSessionData.lots`
- `_renderCard(node, lot)` — заполнить поля карточки: название, цена, скорость, бак, тяга, бейдж состояния
- `onCardTap(_, indexStr)` — показать `detailPanel`, скрыть `marketListPanel`, вызвать `detailController.showLot(lots[index])`
- `onHopTap()`:
  - Проверить баланс >= `ShipMarket.getHopCost(hopCount)`
  - Списать стоимость, инкрементировать `MarketSessionData.hopCount`
  - Перегенерировать лоты, обновить UI
- `_updateHopButton()` — обновить текст стоимости, заблокировать если не хватает денег

### 3. ShipDetailController.ts

Создать `game/assets/scripts/ui/ShipDetailController.ts` (extends Component):

**@property fields (labels):**
- `shipNameLabel: Label`
- `priceLabel: Label`
- `speedLabel: Label`
- `tankLabel: Label`
- `fuelConsLabel: Label`
- `tractionLabel: Label`
- `autopilotLabel: Label`
- `armorLabel: Label`
- `cargoLabel: Label`
- `damageWarningLabel: Label`
- `buyButton: Button`
- `conditionLabel: Label`

**Methods:**
- `showLot(lot: ShipLot)` — заполнить все поля, показать повреждения красным через `node.getComponent(Label).color`
- `onBuyTap()`:
  - `const updated = ShipMarket.purchase(lot, playerData)`
  - `SaveManager.getInstance().savePlayerData(updated)`
  - `MarketSessionData.clear()`
  - `director.loadScene('MainMenu')`
- `onBackTap()` — скрыть `detailPanel`, показать `marketListPanel`

### 4. Обновить CharacterCreationController.ts

В методе `onConfirm()` заменить `director.loadScene('MainMenu')` на `director.loadScene('ShipMarket')`.

### 5. ShipMarket.scene в Cocos Editor

Создать сцену согласно инструкции ниже.

---

## Cocos Editor — Пошаговая инструкция создания ShipMarket.scene

### Шаг 1 — Создать сцену

1. В панели **Assets** (снизу слева) перейди в папку `assets/scenes/`
2. Правый клик → **Create → Scene**
3. Переименуй в **ShipMarket**
4. Двойной клик — откроется в редакторе

### Шаг 2 — Настроить Canvas

1. В **Hierarchy** выбери узел **Canvas**
2. В **Inspector** найди компонент **Canvas**:
   - **Design Resolution:** 1920 × 1080
   - **Fit Width:** ☐ (выключено)
   - **Fit Height:** ☐ (выключено)
3. Добавь компонент **Widget** на Canvas:
   - **Align Mode:** ON_WINDOW_RESIZE
   - Включи все 4 стороны (Top/Bottom/Left/Right = 0)

### Шаг 3 — Иерархия узлов

Создай следующее дерево (правый клик на узле → Create Empty Node, затем переименуй):

```
Canvas
├── Camera (уже есть)
└── ShipMarketController  ← корневой узел контроллера
    ├── MarketListPanel   ← панель списка (active = true)
    │   ├── Title         ← Label "Рынок кораблей"
    │   ├── Card_0        ← карточка 1
    │   │   ├── NameLabel
    │   │   ├── PriceLabel
    │   │   ├── SpeedLabel
    │   │   ├── TankLabel
    │   │   ├── TractionLabel
    │   │   ├── ConditionBadge  ← Label
    │   │   └── TapArea         ← Button (прозрачный, на всю карточку)
    │   ├── Card_1        ← карточка 2 (аналогично Card_0)
    │   ├── Card_2        ← карточка 3 (аналогично Card_0)
    │   └── HopButton     ← Button "Летим на другой рынок"
    │       └── HopCostLabel  ← Label (дочерний узел кнопки)
    └── ShipDetailPanel   ← панель детализации (active = false)
        ├── ShipNameLabel
        ├── PriceLabel
        ├── ConditionLabel
        ├── SpeedLabel
        ├── TankLabel
        ├── FuelConsLabel
        ├── TractionLabel
        ├── AutopilotLabel
        ├── ArmorLabel
        ├── CargoLabel
        ├── DamageWarningLabel
        ├── BuyButton
        └── BackButton
```

### Шаг 4 — Позиции и размеры элементов

**MarketListPanel** — Widget: заполняет весь Canvas (Top/Bottom/Left/Right = 0)

**Title:**
- **UITransform:** 1200 × 80
- **Widget:** Align Top = 40, Horizontal Center = 0
- **Label:** "Рынок кораблей", Size 48, Bold, Color белый

**Card_0, Card_1, Card_2** — три карточки по вертикали:
- **UITransform:** 900 × 200
- **Widget:** Horizontal Center = 0
  - Card_0: Top = 160
  - Card_1: Top = 380
  - Card_2: Top = 600
- Добавь компонент **Sprite** на каждую карточку → цвет тёмно-серый `#2A2A3A`, Opacity = 200

Внутри каждой карточки:
| Узел | Позиция (X, Y) | Размер | Текст |
|---|---|---|---|
| NameLabel | -380, 60 | 400 × 50 | название корабля |
| PriceLabel | 200, 60 | 300 × 50 | цена |
| SpeedLabel | -380, 10 | 200 × 40 | "Скор: X" |
| TankLabel | -160, 10 | 200 × 40 | "Бак: X" |
| TractionLabel | 60, 10 | 200 × 40 | "Тяга: X" |
| ConditionBadge | 300, 10 | 160 × 40 | НОВЫЙ/Б/У/НЕПОЛНЫЙ |
| TapArea | 0, 0 | 900 × 200 | Button, без спрайта, Opacity=0 |

**HopButton:**
- **UITransform:** 600 × 80
- **Widget:** Bottom = 60, Horizontal Center = 0

**ShipDetailPanel** — Widget: заполняет весь Canvas, **active = false**

Внутри ShipDetailPanel (все элементы выровнены по центру):
| Узел | Y | Размер | Описание |
|---|---|---|---|
| ShipNameLabel | 430 | 1200 × 70 | название, Size 52 |
| ConditionLabel | 360 | 600 × 50 | состояние |
| PriceLabel | 290 | 600 × 60 | цена, Size 44 |
| SpeedLabel | 220 | 800 × 45 | скорость |
| TankLabel | 170 | 800 × 45 | бак |
| FuelConsLabel | 120 | 800 × 45 | расход |
| TractionLabel | 70 | 800 × 45 | тяга |
| AutopilotLabel | 20 | 800 × 45 | автопилот |
| ArmorLabel | -30 | 800 × 45 | броня |
| CargoLabel | -80 | 800 × 45 | груз |
| DamageWarningLabel | -160 | 1000 × 80 | повреждения (красный) |
| BuyButton | -280 | 500 × 90 | "Купить" |
| BackButton | -380 | 300 × 70 | "Назад" |

### Шаг 5 — Привязать скрипт ShipMarketController

1. Выбери узел **ShipMarketController** в Hierarchy
2. В Inspector → **Add Component** → **ShipMarketController**
3. Привяжи поля:
   - **Card Nodes** (size=3): перетащи Card_0, Card_1, Card_2
   - **Hop Button**: перетащи HopButton
   - **Hop Cost Label**: перетащи HopCostLabel
   - **Market List Panel**: перетащи MarketListPanel
   - **Detail Panel**: перетащи ShipDetailPanel
   - **Detail Controller**: перетащи ShipDetailPanel (там будет ShipDetailController)

### Шаг 6 — Привязать скрипт ShipDetailController

1. Выбери узел **ShipDetailPanel** в Hierarchy
2. **Add Component** → **ShipDetailController**
3. Привяжи все Label и Button поля соответственно

### Шаг 7 — Привязать Click Events

**TapArea на каждой карточке:**
- Card_0 → TapArea → Click Events → +
  - Node: ShipMarketController
  - Component: ShipMarketController
  - Method: onCardTap
  - CustomEventData: "0"
- Card_1: аналогично, CustomEventData: "1"
- Card_2: аналогично, CustomEventData: "2"

**HopButton → Click Events:**
- Node: ShipMarketController → onHopTap

**BuyButton → Click Events:**
- Node: ShipDetailPanel → ShipDetailController → onBuyTap

**BackButton → Click Events:**
- Node: ShipDetailPanel → ShipDetailController → onBackTap

### Шаг 8 — Добавить сцену в Build Settings

1. **Project → Build**
2. В **Included Scenes** поставь галочку рядом с **ShipMarket**

### Шаг 9 — Сохранить

**Ctrl+S**

---

## Acceptance Criteria

- [ ] `ShipMarket.scene` создана и открывается без ошибок
- [ ] При загрузке сцены в Preview — показываются 3 карточки с данными
- [ ] Тап на карточку → открывается детальная панель со всеми характеристиками
- [ ] Кнопка "Назад" возвращает к списку
- [ ] Кнопка "Купить" → баланс списан → переход в MainMenu
- [ ] "Летим на другой рынок" — первый раз бесплатно, второй стоит 5 000
- [ ] `CharacterCreationController.onConfirm()` ведёт в ShipMarket (не MainMenu)
- [ ] `npm run typecheck` — нет ошибок
- [ ] `npm test` — все тесты проходят

## Context Files

- [tech-spec.md](../tech-spec.md) — Architecture Decisions, ShipMarketController design
- [user-spec.md](../user-spec.md) — UI описание, карточки, детализация
- [ShipMarket.ts](../../../../game/assets/scripts/economy/ShipMarket.ts)
- [ShipLotGenerator.ts](../../../../game/assets/scripts/economy/ShipLotGenerator.ts)
- [CharacterCreationController.ts](../../../../game/assets/scripts/ui/CharacterCreationController.ts)
- [SceneData.ts](../../../../game/assets/scripts/utils/SceneData.ts) — паттерн transfer object
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)
- [ux-guidelines.md](../../../../.claude/skills/project-knowledge/references/ux-guidelines.md)

## Verification Steps

- Шаг 1: `npm run typecheck` — нет ошибок
- Шаг 2: `npm test` — все тесты проходят
- Шаг 3: Play → Onboarding → CharacterCreation → ShipMarket — 3 карточки видны
- Шаг 4: Тап на карточку → детализация, тап "Назад" → список
- Шаг 5: Купить корабль → MainMenu загружается

## Details

**Files:**
- `game/assets/scripts/utils/MarketSessionData.ts` — новый файл
- `game/assets/scripts/ui/ShipMarketController.ts` — новый файл
- `game/assets/scripts/ui/ShipDetailController.ts` — новый файл
- `game/assets/scripts/ui/CharacterCreationController.ts` — изменить loadScene в onConfirm()
- `game/assets/scenes/ShipMarket.scene` — создаётся в Cocos Editor

**Dependencies:** Task 1, 2, 3.

**Implementation hints:**
- `resources.load` принимает путь без расширения и папки `resources/`: `'configs/ships'`
- Для отображения повреждений красным: `label.color = new Color(255, 80, 80, 255)`
- Баланс игрока читать из `SaveManager.getInstance().loadPlayerData()?.balance ?? 0`
- `onCardTap` получает `(event: EventTouch, customEventData: string)` — индекс в customEventData

## Reviewers

- **code-reviewer** → `logs/working/task-4/code-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md
- [ ] Если отклонились от спека — описать отклонение и причину
