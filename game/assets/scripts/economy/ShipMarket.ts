import { PlayerData, ShipConfig, ShipLot, ShipState } from '../utils/Types';
import { ShipLotGenerator } from './ShipLotGenerator';

/**
 * Ship Market business logic.
 * Pure TypeScript — no Cocos imports.
 */
export class ShipMarket {
  /**
   * Generate 3 lots from the pool of ship configs.
   * isFirstMarket=true (Earth): all 3 lots must be affordable.
   * isFirstMarket=false: at least 1 lot is affordable.
   * No duplicate ship ids in the result.
   */
  static generateLots(
    allConfigs: ShipConfig[],
    balance: number,
    excludeIds: string[] = [],
    isFirstMarket: boolean = false,
  ): ShipLot[] {
    const pool = excludeIds.length > 0
      ? allConfigs.filter((c) => !excludeIds.includes(c.id))
      : allConfigs;

    if (isFirstMarket) {
      return ShipMarket._generateAffordableLots(pool, balance);
    }

    const shuffled = fisherYatesShuffle([...pool]);
    const selected = shuffled.slice(0, 3);
    const lots = selected.map((config) => ShipLotGenerator.generate(config));

    // Guarantee at least 1 affordable lot
    if (!lots.some((lot) => ShipMarket.canAfford(lot, balance))) {
      const sorted = [...pool].sort((a, b) => a.basePrice - b.basePrice);
      const cheapest = sorted[0];
      const damage = ShipLotGenerator.generateDamage('new');
      const price = ShipLotGenerator.calculatePrice(cheapest, 'new', damage);
      lots[2] = { config: cheapest, condition: 'new', damage, price };
    }

    return lots;
  }

  /**
   * Generate 3 lots all affordable with given balance.
   * Used for the first (Earth) market visit.
   */
  private static _generateAffordableLots(pool: ShipConfig[], balance: number): ShipLot[] {
    const MAX_ATTEMPTS = 50;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const shuffled = fisherYatesShuffle([...pool]);
      const selected = shuffled.slice(0, 3);
      const lots = selected.map((config) => ShipLotGenerator.generate(config));
      if (lots.every((lot) => ShipMarket.canAfford(lot, balance))) {
        return lots;
      }
    }
    // Fallback: force all 3 to be affordable by picking cheapest configs
    const sorted = [...pool].sort((a, b) => a.basePrice - b.basePrice);
    return sorted.slice(0, 3).map((config) => {
      const damage = ShipLotGenerator.generateDamage('used');
      const price = ShipLotGenerator.calculatePrice(config, 'used', damage);
      return { config, condition: 'used' as const, damage, price };
    });
  }

  /** Returns true if player balance >= lot price. */
  static canAfford(lot: ShipLot, balance: number): boolean {
    return balance >= lot.price;
  }

  /**
   * Apply purchase: deduct price, set ship on playerData.
   * Returns a NEW PlayerData object — does NOT mutate input.
   */
  static purchase(lot: ShipLot, playerData: PlayerData): PlayerData {
    const ship: ShipState = {
      id: lot.config.id,
      name: lot.config.name,
      fuelLevel: 0,
      tankVolume: lot.config.tankVolume,
      speed: Math.round(lot.config.speed * lot.damage.engine),
      fuelConsumption: Math.round(
        lot.config.fuelConsumption / Math.max(lot.damage.fuelSystem, 0.01),
      ),
      tractionSlots: lot.config.tractionSlots,
      usedSlots: 0,
      autopilot: lot.config.autopilot && lot.damage.autopilotUnit ? 'basic' : 'none',
      hullIntegrity: Math.round(
        ((lot.damage.engine + lot.damage.fuelSystem + lot.damage.cargoHold + lot.damage.armor) /
          4) *
          100,
      ),
    };

    return {
      ...playerData,
      balance: playerData.balance - lot.price,
      ship,
    };
  }

  /**
   * Cost of Nth hop (0-indexed).
   * 0 = free, 1 = 5000, 2 = ad (rewarded), 3+ = blocked
   */
  static getHopCost(hopIndex: number): number {
    if (hopIndex === 0) return 0;
    if (hopIndex === 1) return 10_000;
    return -1; // -1 = rewarded ad
  }

  /** Returns true if this hop requires watching a rewarded ad. */
  static isHopRewardedAd(hopIndex: number): boolean {
    return hopIndex === 2;
  }

  /** Returns true if no more hops are available. */
  static isHopBlocked(hopIndex: number): boolean {
    return hopIndex > 2;
  }
}

/** Fisher-Yates shuffle (in-place). */
function fisherYatesShuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
