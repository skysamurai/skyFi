import {
  _decorator,
  Component,
  Node,
  Button,
  Label,
  resources,
  JsonAsset,
  EventTouch,
  Color,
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

  private _allConfigs: ShipConfig[] = [];

  onLoad(): void {
    resources.load('configs/ships', JsonAsset, (err, asset) => {
      if (err) {
        console.error('ShipMarketController: failed to load ships.json', err);
        return;
      }

      this._allConfigs = (asset as JsonAsset).json as ShipConfig[];
      const playerData = SaveManager.getInstance().loadPlayerData();
      const balance = playerData?.balance ?? 0;

      MarketSessionData.lots = ShipMarket.generateLots(this._allConfigs, balance);
      this._renderLots();
      this._updateHopButton();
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
  }

  /**
   * Called by TapArea button click event.
   * customEventData = "0" | "1" | "2" (card index).
   */
  onCardTap(_event: EventTouch, customEventData: string): void {
    const index = parseInt(customEventData, 10);
    const lots = MarketSessionData.lots;
    if (index < 0 || index >= lots.length) return;

    this.detailController.showLot(lots[index], this.marketListPanel);
    this.marketListPanel.active = false;
    this.detailPanel.active = true;
  }

  /** Called by HopButton click event. */
  onHopTap(): void {
    const hopCost = ShipMarket.getHopCost(MarketSessionData.hopCount);
    const playerData = SaveManager.getInstance().loadPlayerData();
    if (!playerData) return;

    if (playerData.balance < hopCost) return;

    // Deduct hop cost
    if (hopCost > 0) {
      const updated = { ...playerData, balance: playerData.balance - hopCost };
      SaveManager.getInstance().savePlayerData(updated);
    }

    MarketSessionData.hopCount++;
    MarketSessionData.lots = ShipMarket.generateLots(
      this._allConfigs,
      playerData.balance - hopCost,
    );

    this._renderLots();
    this._updateHopButton();
  }

  /** Update hop button label and interactable state. */
  private _updateHopButton(): void {
    const nextCost = ShipMarket.getHopCost(MarketSessionData.hopCount);
    const playerData = SaveManager.getInstance().loadPlayerData();
    const balance = playerData?.balance ?? 0;

    if (nextCost === 0) {
      this.hopCostLabel.string = 'Бесплатно';
    } else {
      this.hopCostLabel.string = `${nextCost.toLocaleString('ru-RU')} ₽`;
    }

    this.hopButton.interactable = balance >= nextCost;
  }
}
