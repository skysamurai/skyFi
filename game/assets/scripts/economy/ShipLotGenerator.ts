import { ShipCondition, ShipConfig, ShipDamage, ShipLot } from '../utils/Types';

/**
 * Generates random ship market lots from a ShipConfig.
 * Pure TypeScript — no Cocos imports.
 */
export class ShipLotGenerator {
  /** Condition probabilities: new 30%, used 50%, incomplete 20% */
  static pickCondition(): ShipCondition {
    const roll = Math.random();
    if (roll < 0.30) return 'new';
    if (roll < 0.80) return 'used';
    return 'incomplete';
  }

  /** Generate per-system damage based on ship condition. */
  static generateDamage(condition: ShipCondition): ShipDamage {
    if (condition === 'new') {
      return {
        engine: 1.0,
        fuelSystem: 1.0,
        cargoHold: 1.0,
        armor: 1.0,
        asteroidShield: true,
        weapons: true,
        autopilotUnit: true,
      };
    }

    if (condition === 'incomplete') {
      return {
        engine: 1.0,
        fuelSystem: 1.0,
        cargoHold: 1.0,
        armor: 1.0,
        asteroidShield: false,                 // always missing — ship is not fully equipped
        weapons: Math.random() >= 0.50,        // false in 50% of cases
        autopilotUnit: Math.random() >= 0.70,  // false in 70% of cases
      };
    }

    // condition === 'used'
    return {
      engine: randRange(0.10, 0.90),
      fuelSystem: randRange(0.10, 0.90),
      cargoHold: randRange(0.20, 0.80),
      armor: randRange(0.40, 1.0),
      asteroidShield: Math.random() >= 0.60, // false in 60%
      weapons: Math.random() >= 0.50, // false in 50%
      autopilotUnit: Math.random() >= 0.40, // false in 40%
    };
  }

  /** Calculate lot price based on config, condition and damage. */
  static calculatePrice(
    config: ShipConfig,
    condition: ShipCondition,
    damage: ShipDamage,
  ): number {
    if (condition === 'new') {
      return config.basePrice;
    }

    if (condition === 'incomplete') {
      const factor = randRange(0.65, 0.80);
      return Math.round(config.basePrice * factor);
    }

    // condition === 'used'
    const numericAvg =
      (damage.engine + damage.fuelSystem + damage.cargoHold + damage.armor) / 4;
    const multiplier = Math.max(numericAvg * randRange(0.85, 1.0), 0.30);
    return Math.round(config.basePrice * multiplier);
  }

  /** Generate a complete market lot from a ship config. */
  static generate(config: ShipConfig): ShipLot {
    const condition = ShipLotGenerator.pickCondition();
    const damage = ShipLotGenerator.generateDamage(condition);
    const price = ShipLotGenerator.calculatePrice(config, condition, damage);
    return { config, condition, damage, price };
  }
}

/** Uniform random in [min, max]. */
function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
