import { _decorator, Component, Label, Button, Node, Color, director, Sprite, SpriteFrame } from 'cc';
import { ShipLot } from '../utils/Types';
import { ShipMarket } from '../economy/ShipMarket';
import { MarketSessionData } from '../utils/MarketSessionData';
import SaveManager from '../managers/SaveManager';

const { ccclass, property } = _decorator;

const COLOR_RED = new Color(255, 80, 80, 255);
const COLOR_WHITE = new Color(255, 255, 255, 255);
const COLOR_GREEN = new Color(80, 255, 80, 255);

/** Maps ShipCondition to a Russian display label. */
const CONDITION_LABELS: Record<string, string> = {
  new: 'НОВЫЙ',
  used: 'Б/У',
  incomplete: 'НЕПОЛНЫЙ',
};

@ccclass('ShipDetailController')
export class ShipDetailController extends Component {
  @property(Label)
  shipNameLabel: Label = null!;

  @property(Label)
  priceLabel: Label = null!;

  @property(Label)
  speedLabel: Label = null!;

  @property(Label)
  tankLabel: Label = null!;

  @property(Label)
  fuelConsLabel: Label = null!;

  @property(Label)
  tractionLabel: Label = null!;

  @property(Label)
  autopilotLabel: Label = null!;

  @property(Label)
  armorLabel: Label = null!;

  @property(Label)
  cargoLabel: Label = null!;

  @property(Label)
  damageWarningLabel: Label = null!;

  @property(Button)
  buyButton: Button = null!;

  @property(Label)
  conditionLabel: Label = null!;

  @property(Node)
  shipImageNode: Node = null!;

  @property(Label)
  balanceLabel: Label = null!;

  private _currentLot: ShipLot | null = null;
  private _marketListPanel: Node | null = null;

  /**
   * Show detailed view of a ship lot.
   * @param lot The ShipLot to display.
   * @param marketListPanel Reference to the market list panel (for back navigation).
   */
  showLot(lot: ShipLot, marketListPanel: Node, shipSprite: SpriteFrame | null = null): void {
    this._currentLot = lot;
    this._marketListPanel = marketListPanel;

    const cfg = lot.config;
    const dmg = lot.damage;

    this.shipNameLabel.string = cfg.name;
    this.priceLabel.string = `${lot.price.toLocaleString('ru-RU')} ₽`;

    // Set ship image from pre-bound sprite passed by caller
    if (this.shipImageNode && shipSprite) {
      const sprite = this.shipImageNode.getComponent(Sprite);
      if (sprite) sprite.spriteFrame = shipSprite;
    }

    const conditionText = CONDITION_LABELS[lot.condition] ?? lot.condition;
    this.conditionLabel.string = conditionText;

    // Speed — show damage-degraded value for used ships
    const effectiveSpeed = Math.round(cfg.speed * dmg.engine);
    this.speedLabel.string = `Скорость: ${effectiveSpeed}`;
    this.speedLabel.color = dmg.engine < 1.0 ? COLOR_RED : COLOR_WHITE;

    // Tank
    this.tankLabel.string = `Бак: ${cfg.tankVolume}`;

    // Fuel consumption — increased when fuel system damaged
    const effectiveFuelCons = Math.round(cfg.fuelConsumption / Math.max(dmg.fuelSystem, 0.01));
    this.fuelConsLabel.string = `Расход: ${effectiveFuelCons}`;
    this.fuelConsLabel.color = dmg.fuelSystem < 1.0 ? COLOR_RED : COLOR_WHITE;

    // Traction
    this.tractionLabel.string = `Тяга (слоты): ${cfg.tractionSlots}`;

    // Autopilot
    const hasAutopilot = cfg.autopilot && dmg.autopilotUnit;
    this.autopilotLabel.string = `Автопилот: ${hasAutopilot ? 'Да' : 'Нет'}`;
    this.autopilotLabel.color = cfg.autopilot && !dmg.autopilotUnit ? COLOR_RED : COLOR_WHITE;

    // Armor
    const effectiveArmor = Math.round(cfg.armor * dmg.armor);
    this.armorLabel.string = `Броня: ${effectiveArmor}`;
    this.armorLabel.color = dmg.armor < 1.0 ? COLOR_RED : COLOR_WHITE;

    // Cargo
    this.cargoLabel.string = `Груз (слоты): ${cfg.cargoSlots}`;
    this.cargoLabel.color = dmg.cargoHold < 1.0 ? COLOR_RED : COLOR_WHITE;

    // Damage warning
    this._renderDamageWarning(lot);

    // Buy button — disable if player cannot afford
    const playerData = SaveManager.getInstance().loadPlayerData();
    const balance = playerData?.balance ?? 0;
    this.buyButton.interactable = balance >= lot.price;
    if (this.balanceLabel) {
      this.balanceLabel.string = `Баланс: ${balance.toLocaleString('ru-RU')} ₽`;
    }
  }

  /** Build a summary of all damaged systems. */
  private _renderDamageWarning(lot: ShipLot): void {
    const warnings: string[] = [];
    const dmg = lot.damage;

    if (dmg.engine < 1.0) warnings.push(`двигатель: ${Math.round(dmg.engine * 100)}%`);
    if (dmg.fuelSystem < 1.0)
      warnings.push(`топливная система: ${Math.round(dmg.fuelSystem * 100)}%`);
    if (dmg.cargoHold < 1.0) warnings.push(`грузовой отсек: ${Math.round(dmg.cargoHold * 100)}%`);
    if (dmg.armor < 1.0) warnings.push(`броня: ${Math.round(dmg.armor * 100)}%`);
    if (!dmg.asteroidShield) warnings.push('астероидный щит: отсутствует');
    if (!dmg.weapons) warnings.push('оружие: отсутствует');
    if (!dmg.autopilotUnit) warnings.push('автопилот: повреждён');

    if (warnings.length > 0) {
      this.damageWarningLabel.string = this._wrapAtComma(`Повреждения: ${warnings.join(', ')}`, 50);
      this.damageWarningLabel.color = COLOR_RED;
      this.damageWarningLabel.node.active = true;
    } else {
      this.damageWarningLabel.string = 'Корабль в идеальном состоянии';
      this.damageWarningLabel.color = COLOR_GREEN;
      this.damageWarningLabel.node.active = true;
    }
  }

  /** Wrap text at comma boundaries so no line exceeds maxLen characters. */
  private _wrapAtComma(text: string, maxLen: number): string {
    if (text.length <= maxLen) return text;
    const lines: string[] = [];
    let remaining = text;
    while (remaining.length > maxLen) {
      const commaIdx = remaining.indexOf(',', maxLen);
      if (commaIdx === -1) break;
      lines.push(remaining.slice(0, commaIdx + 1));
      remaining = remaining.slice(commaIdx + 1).trimStart();
    }
    lines.push(remaining);
    return lines.join('\n');
  }

  /** Called by BuyButton click event. */
  onBuyTap(): void {
    if (!this._currentLot) return;

    const playerData = SaveManager.getInstance().loadPlayerData();
    if (!playerData) return;

    if (!ShipMarket.canAfford(this._currentLot, playerData.balance)) return;

    const purchased = ShipMarket.purchase(this._currentLot, playerData);
    const updated = { ...purchased, currentPlanet: MarketSessionData.currentPlanetId };
    SaveManager.getInstance().savePlayerData(updated);
    MarketSessionData.clear();
    director.loadScene('MainMenu');
  }

  /** Called by BackButton click event. */
  onBackTap(): void {
    this.node.active = false;
    if (this._marketListPanel) {
      this._marketListPanel.active = true;
    }
  }
}
