import {
  _decorator,
  Component,
  Node,
  Button,
  Label,
  Sprite,
  SpriteFrame,
  resources,
  JsonAsset,
  EventTouch,
  Color,
  tween,
  Vec3,
} from 'cc';
import { ShipConfig, ShipLot } from '../utils/Types';
import { ShipMarket } from '../economy/ShipMarket';
import { MarketSessionData } from '../utils/MarketSessionData';
import SaveManager from '../managers/SaveManager';
import { ShipDetailController } from './ShipDetailController';

const { ccclass, property } = _decorator;

/** Maps ShipCondition to a Russian display label. */
const CONDITION_LABELS: Record<string, string> = {
  new: 'НОВЫЙ',
  used: 'Б/У',
  incomplete: 'НЕПОЛНЫЙ',
};

@ccclass('ShipMarketController')
export class ShipMarketController extends Component {
  @property([Node])
  cardNodes: Node[] = [];

  @property(Button)
  hopButton: Button = null!;

  @property(Label)
  hopCostLabel: Label = null!;

  @property(Node)
  marketListPanel: Node = null!;

  @property(Node)
  detailPanel: Node = null!;

  @property(ShipDetailController)
  detailController: ShipDetailController = null!;

  @property(Label)
  balanceLabel: Label = null!;

  @property(Node)
  bgCurrent: Node = null!;

  @property(Node)
  bgNext: Node = null!;

  /**
   * Background images: index 0 = Earth (always first),
   * index 1-4 = Moon, Mars, Mercury, Venus (2 picked randomly on load).
   */
  @property([SpriteFrame])
  marketBackgrounds: SpriteFrame[] = [];

  /** Planet IDs matching marketBackgrounds order: earth, moon, mars, mercury, venus. */
  private static readonly PLANET_IDS = ['earth', 'moon', 'mars', 'mercury', 'venus'];

  /** Ship IDs in the same order as newSprites / usedSprites / incompleteSprites arrays. */
  private static readonly SHIP_IDS = [
    'scavenger_01', 'scavenger_02', 'scavenger_03', 'scavenger_04',
    'courier_01',   'courier_02',   'courier_03',   'courier_04',
    'trader_01',    'trader_02',    'trader_03',    'trader_04',
    'veteran_01',   'veteran_02',   'veteran_03',   'veteran_04',
    'flagship_01',  'flagship_02',  'flagship_03',  'flagship_04',
  ];

  @property([SpriteFrame])
  newSprites: SpriteFrame[] = [];

  @property([SpriteFrame])
  usedSprites: SpriteFrame[] = [];

  @property([SpriteFrame])
  incompleteSprites: SpriteFrame[] = [];

  private _allConfigs: ShipConfig[] = [];
  private _hopBackgrounds: SpriteFrame[] = [];
  private _hopPlanetIds: string[] = [];
  private _isAnimating: boolean = false;

  private _getSpriteFor(shipId: string, condition: string): SpriteFrame | null {
    const idx = ShipMarketController.SHIP_IDS.indexOf(shipId);
    if (idx === -1) return null;
    const arr =
      condition === 'used' ? this.usedSprites
      : condition === 'incomplete' ? this.incompleteSprites
      : this.newSprites;
    return arr[idx] ?? null;
  }

  onLoad(): void {
    resources.load('configs/ships', JsonAsset, (err, asset) => {
      if (err) {
        console.error('ShipMarketController: failed to load ships.json', err);
        return;
      }

      this._allConfigs = (asset as JsonAsset).json as ShipConfig[];
      const playerData = SaveManager.getInstance().loadPlayerData();
      const balance = playerData?.balance ?? 0;

      MarketSessionData.lots = ShipMarket.generateLots(this._allConfigs, balance, [], MarketSessionData.hopCount === 0);
      this._initHopBackgrounds();
      this._renderLots();
      this._updateHopButton();
      this._updateBalanceLabel();
    });
  }

  /** Fill all 3 card nodes with current lot data. */
  private _renderLots(): void {
    const lots = MarketSessionData.lots;
    for (let i = 0; i < this.cardNodes.length; i++) {
      if (i < lots.length) {
        this._renderCard(this.cardNodes[i], lots[i]);
        this.cardNodes[i].active = true;
      } else {
        this.cardNodes[i].active = false;
      }
    }
  }

  /** Populate a single card node with lot data. */
  private _renderCard(node: Node, lot: ShipLot): void {
    const setLabel = (childName: string, text: string, color?: Color): void => {
      const child = node.getChildByName(childName);
      if (!child) return;
      const label = child.getComponent(Label);
      if (!label) return;
      label.string = text;
      if (color) {
        label.color = color;
      }
    };

    setLabel('NameLabel', lot.config.name);
    setLabel('PriceLabel', `${lot.price.toLocaleString('ru-RU')} ₽`);
    setLabel('SpeedLabel', `Скор: ${lot.config.speed}`);
    setLabel('TankLabel', `Бак: ${lot.config.tankVolume}`);
    setLabel('TractionLabel', `Тяга: ${lot.config.tractionSlots}`);

    const conditionText = CONDITION_LABELS[lot.condition] ?? lot.condition;
    const conditionColor =
      lot.condition === 'new'
        ? new Color(80, 255, 80, 255)
        : lot.condition === 'used'
          ? new Color(255, 200, 60, 255)
          : new Color(255, 80, 80, 255);
    setLabel('ConditionBadge', conditionText, conditionColor);

    // Set ship image from pre-bound sprite arrays (always assign, even null — clears old sprite)
    const imageNode = node.getChildByName('ShipImage');
    if (imageNode) {
      const sprite = imageNode.getComponent(Sprite);
      if (sprite) {
        sprite.spriteFrame = this._getSpriteFor(lot.config.id, lot.condition);
      }
    }
  }

  /**
   * Called by TapArea button click event.
   * customEventData = "0" | "1" | "2" (card index).
   */
  onCardTap(_event: EventTouch, customEventData: string): void {
    const index = parseInt(customEventData, 10);
    const lots = MarketSessionData.lots;
    if (index < 0 || index >= lots.length) return;

    const lot = lots[index];
    const sprite = this._getSpriteFor(lot.config.id, lot.condition);
    this.detailController.showLot(lot, this.marketListPanel, sprite);
    this.marketListPanel.active = false;
    this.detailPanel.active = true;
  }

  /** Called by HopButton click event. */
  onHopTap(): void {
    if (ShipMarket.isHopBlocked(MarketSessionData.hopCount)) return;

    if (ShipMarket.isHopRewardedAd(MarketSessionData.hopCount)) {
      // TODO: show rewarded ad via Yandex SDK, then call _doHop(0)
      this._doHop(0);
      return;
    }

    const hopCost = ShipMarket.getHopCost(MarketSessionData.hopCount);
    const playerData = SaveManager.getInstance().loadPlayerData();
    if (!playerData) return;
    if (playerData.balance < hopCost) return;

    if (hopCost > 0) {
      const updated = { ...playerData, balance: playerData.balance - hopCost };
      SaveManager.getInstance().savePlayerData(updated);
    }

    this._doHop(hopCost);
  }

  /** Pick 3 random backgrounds from planets 1-4, build hop sequence: [earth, rnd1, rnd2, rnd3]. */
  private _initHopBackgrounds(): void {
    if (this.marketBackgrounds.length < 2) {
      this._hopBackgrounds = [...this.marketBackgrounds];
      this._hopPlanetIds = ShipMarketController.PLANET_IDS.slice(0, this.marketBackgrounds.length);
      return;
    }
    const pool = this.marketBackgrounds.slice(1); // exclude Earth (index 0)
    const planetPool = ShipMarketController.PLANET_IDS.slice(1);
    // Fisher-Yates shuffle — same indices for both arrays
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
      [planetPool[i], planetPool[j]] = [planetPool[j], planetPool[i]];
    }
    this._hopBackgrounds = [this.marketBackgrounds[0], pool[0], pool[1], pool[2]];
    this._hopPlanetIds = [ShipMarketController.PLANET_IDS[0], planetPool[0], planetPool[1], planetPool[2]];
  }

  private _doHop(deductedCost: number): void {
    const playerData = SaveManager.getInstance().loadPlayerData();
    const balance = (playerData?.balance ?? 0) - deductedCost;

    const prevIds = MarketSessionData.lots.map((l) => l.config.id);
    MarketSessionData.hopCount++;
    MarketSessionData.lots = ShipMarket.generateLots(this._allConfigs, balance, prevIds);

    const direction: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
    const nextBg = this._hopBackgrounds[MarketSessionData.hopCount] ?? null;
    this._slideBackground(direction, nextBg, () => {
      MarketSessionData.currentPlanetId = this._hopPlanetIds[MarketSessionData.hopCount] ?? 'earth';
      this._renderLots();
      this._updateHopButton();
      this._updateBalanceLabel();
    });
  }

  /**
   * Slides bgCurrent out and bgNext in.
   * direction: 1 = new bg comes from right, -1 = from left.
   */
  private _slideBackground(direction: 1 | -1, nextFrame: SpriteFrame | null, onComplete?: () => void): void {
    if (this._isAnimating) return;
    this._isAnimating = true;

    const SCREEN_W = 1920;

    // Set next background sprite
    if (nextFrame) {
      const sprite = this.bgNext.getComponent(Sprite);
      if (sprite) sprite.spriteFrame = nextFrame;
    }

    // Position bgNext off-screen
    this.bgNext.setPosition(new Vec3(SCREEN_W * direction, 0, 0));
    this.bgNext.active = true;

    const duration = 0.4;

    tween(this.bgCurrent)
      .to(duration, { position: new Vec3(-SCREEN_W * direction, 0, 0) })
      .call(() => { this.bgCurrent.active = false; })
      .start();

    tween(this.bgNext)
      .to(duration, { position: new Vec3(0, 0, 0) })
      .call(() => {
        // Swap current and next
        const temp = this.bgCurrent;
        this.bgCurrent = this.bgNext;
        this.bgNext = temp;
        this._isAnimating = false;
        onComplete?.();
      })
      .start();
  }

  /** Update hop button label and interactable state. */
  private _updateHopButton(): void {
    const hopIndex = MarketSessionData.hopCount;
    const playerData = SaveManager.getInstance().loadPlayerData();
    const balance = playerData?.balance ?? 0;

    if (ShipMarket.isHopBlocked(hopIndex)) {
      this.hopButton.node.active = false;
      return;
    }

    if (ShipMarket.isHopRewardedAd(hopIndex)) {
      this.hopCostLabel.string = 'Смотреть рекламу';
      this.hopButton.interactable = true;
      return;
    }

    const cost = ShipMarket.getHopCost(hopIndex);
    this.hopCostLabel.string = cost === 0 ? 'Бесплатно' : `${cost.toLocaleString('ru-RU')} ₽`;
    this.hopButton.interactable = balance >= cost;
  }

  /** Update balance label. */
  private _updateBalanceLabel(): void {
    const playerData = SaveManager.getInstance().loadPlayerData();
    const balance = playerData?.balance ?? 0;
    this.balanceLabel.string = `Баланс: ${balance.toLocaleString('ru-RU')} ₽`;
  }
}
