import { ShipLotGenerator } from '@scripts/economy/ShipLotGenerator';
import { ShipCondition, ShipConfig, ShipDamage } from '@scripts/utils/Types';

const mockConfig: ShipConfig = {
  id: 'test-ship',
  name: 'Test Vessel',
  shipClass: 'courier',
  basePrice: 1_000_000,
  speed: 5000,
  tankVolume: 100,
  fuelConsumption: 2,
  tractionSlots: 4,
  autopilot: true,
  armor: 5,
  cargoSlots: 6,
  hasAsteroidShield: true,
  hasWeapons: true,
};

describe('pickCondition', () => {
  it('returns valid condition', () => {
    const valid: ShipCondition[] = ['new', 'used', 'incomplete'];
    for (let i = 0; i < 100; i++) {
      const result = ShipLotGenerator.pickCondition();
      expect(valid).toContain(result);
    }
  });

  it('respects probability distribution over many samples', () => {
    const counts: Record<ShipCondition, number> = { new: 0, used: 0, incomplete: 0 };
    const N = 10_000;
    for (let i = 0; i < N; i++) {
      counts[ShipLotGenerator.pickCondition()]++;
    }
    // With 10k samples, allow generous tolerance (±10%)
    expect(counts.new / N).toBeGreaterThan(0.20);
    expect(counts.new / N).toBeLessThan(0.40);
    expect(counts.used / N).toBeGreaterThan(0.40);
    expect(counts.used / N).toBeLessThan(0.60);
    expect(counts.incomplete / N).toBeGreaterThan(0.10);
    expect(counts.incomplete / N).toBeLessThan(0.30);
  });
});

describe('generateDamage', () => {
  it('new ship has full stats', () => {
    const damage = ShipLotGenerator.generateDamage('new');
    expect(damage.engine).toBe(1.0);
    expect(damage.fuelSystem).toBe(1.0);
    expect(damage.cargoHold).toBe(1.0);
    expect(damage.armor).toBe(1.0);
    expect(damage.asteroidShield).toBe(true);
    expect(damage.weapons).toBe(true);
    expect(damage.autopilotUnit).toBe(true);
  });

  it('used ship engine within range', () => {
    for (let i = 0; i < 200; i++) {
      const damage = ShipLotGenerator.generateDamage('used');
      expect(damage.engine).toBeGreaterThanOrEqual(0.10);
      expect(damage.engine).toBeLessThanOrEqual(0.90);
    }
  });

  it('used ship fuelSystem within range', () => {
    for (let i = 0; i < 200; i++) {
      const damage = ShipLotGenerator.generateDamage('used');
      expect(damage.fuelSystem).toBeGreaterThanOrEqual(0.10);
      expect(damage.fuelSystem).toBeLessThanOrEqual(0.90);
    }
  });

  it('used ship cargoHold within range', () => {
    for (let i = 0; i < 200; i++) {
      const damage = ShipLotGenerator.generateDamage('used');
      expect(damage.cargoHold).toBeGreaterThanOrEqual(0.20);
      expect(damage.cargoHold).toBeLessThanOrEqual(0.80);
    }
  });

  it('used ship armor within range', () => {
    for (let i = 0; i < 200; i++) {
      const damage = ShipLotGenerator.generateDamage('used');
      expect(damage.armor).toBeGreaterThanOrEqual(0.40);
      expect(damage.armor).toBeLessThanOrEqual(1.0);
    }
  });

  it('incomplete ship has full numeric stats', () => {
    for (let i = 0; i < 50; i++) {
      const damage = ShipLotGenerator.generateDamage('incomplete');
      expect(damage.engine).toBe(1.0);
      expect(damage.fuelSystem).toBe(1.0);
      expect(damage.cargoHold).toBe(1.0);
      expect(damage.armor).toBe(1.0);
    }
  });

  it('incomplete ship always missing asteroidShield, weapons and autopilotUnit can be false', () => {
    let weaponsFalseCount = 0;
    let autopilotFalseCount = 0;
    const N = 200;
    for (let i = 0; i < N; i++) {
      const damage = ShipLotGenerator.generateDamage('incomplete');
      // asteroidShield is always missing for incomplete ships
      expect(damage.asteroidShield).toBe(false);
      if (!damage.weapons) weaponsFalseCount++;
      if (!damage.autopilotUnit) autopilotFalseCount++;
    }
    // weapons missing in ~50% of cases, autopilot in ~70%
    expect(weaponsFalseCount).toBeGreaterThan(0);
    expect(autopilotFalseCount).toBeGreaterThan(0);
  });
});

describe('calculatePrice', () => {
  const fullDamage: ShipDamage = {
    engine: 1.0,
    fuelSystem: 1.0,
    cargoHold: 1.0,
    armor: 1.0,
    asteroidShield: true,
    weapons: true,
    autopilotUnit: true,
  };

  it('new ship price equals basePrice', () => {
    const price = ShipLotGenerator.calculatePrice(mockConfig, 'new', fullDamage);
    expect(price).toBe(mockConfig.basePrice);
  });

  it('used ship price less than basePrice', () => {
    const usedDamage: ShipDamage = {
      engine: 0.5,
      fuelSystem: 0.5,
      cargoHold: 0.5,
      armor: 0.7,
      asteroidShield: false,
      weapons: false,
      autopilotUnit: false,
    };
    for (let i = 0; i < 100; i++) {
      const price = ShipLotGenerator.calculatePrice(mockConfig, 'used', usedDamage);
      expect(price).toBeLessThan(mockConfig.basePrice);
    }
  });

  it('incomplete ship price less than basePrice', () => {
    const incompleteDamage: ShipDamage = {
      engine: 1.0,
      fuelSystem: 1.0,
      cargoHold: 1.0,
      armor: 1.0,
      asteroidShield: true,
      weapons: true,
      autopilotUnit: false,
    };
    for (let i = 0; i < 100; i++) {
      const price = ShipLotGenerator.calculatePrice(mockConfig, 'incomplete', incompleteDamage);
      expect(price).toBeLessThan(mockConfig.basePrice);
    }
  });

  it('price never below 30% of basePrice', () => {
    const worstDamage: ShipDamage = {
      engine: 0.10,
      fuelSystem: 0.10,
      cargoHold: 0.20,
      armor: 0.40,
      asteroidShield: false,
      weapons: false,
      autopilotUnit: false,
    };
    for (let i = 0; i < 200; i++) {
      const price = ShipLotGenerator.calculatePrice(mockConfig, 'used', worstDamage);
      expect(price).toBeGreaterThanOrEqual(mockConfig.basePrice * 0.30);
    }
  });

  it('price is always an integer', () => {
    const damage: ShipDamage = {
      engine: 0.5,
      fuelSystem: 0.6,
      cargoHold: 0.4,
      armor: 0.8,
      asteroidShield: true,
      weapons: false,
      autopilotUnit: true,
    };
    for (let i = 0; i < 50; i++) {
      const price = ShipLotGenerator.calculatePrice(mockConfig, 'used', damage);
      expect(Number.isInteger(price)).toBe(true);
    }
  });
});

describe('generate', () => {
  it('returns ShipLot with correct shape', () => {
    const lot = ShipLotGenerator.generate(mockConfig);
    expect(lot).toHaveProperty('config');
    expect(lot).toHaveProperty('condition');
    expect(lot).toHaveProperty('damage');
    expect(lot).toHaveProperty('price');
    expect(lot.config).toBe(mockConfig);
    expect(['new', 'used', 'incomplete']).toContain(lot.condition);
    expect(typeof lot.damage.engine).toBe('number');
    expect(typeof lot.damage.asteroidShield).toBe('boolean');
    expect(typeof lot.price).toBe('number');
    expect(lot.price).toBeGreaterThan(0);
  });
});
