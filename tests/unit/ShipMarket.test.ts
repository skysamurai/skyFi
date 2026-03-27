import { ShipMarket } from '@scripts/economy/ShipMarket';
import { PlayerData, ShipConfig, ShipDamage, ShipLot } from '@scripts/utils/Types';

// --- Test fixtures ---

const makeConfig = (id: string, basePrice: number, overrides?: Partial<ShipConfig>): ShipConfig => ({
  id,
  name: `Ship ${id}`,
  shipClass: 'courier',
  basePrice,
  speed: 5000,
  tankVolume: 100,
  fuelConsumption: 10,
  tractionSlots: 4,
  autopilot: true,
  armor: 3,
  cargoSlots: 6,
  hasAsteroidShield: true,
  hasWeapons: true,
  ...overrides,
});

const fullDamage: ShipDamage = {
  engine: 1.0,
  fuelSystem: 1.0,
  cargoHold: 1.0,
  armor: 1.0,
  asteroidShield: true,
  weapons: true,
  autopilotUnit: true,
};

const makeLot = (config: ShipConfig, price: number, damage?: Partial<ShipDamage>): ShipLot => ({
  config,
  condition: 'new',
  damage: { ...fullDamage, ...damage },
  price,
});

const makePlayerData = (balance: number): PlayerData => ({
  balance,
  name: 'Test',
  gender: 'male',
  currentPlanet: 'earth',
  ship: null,
  modules: [],
  cargo: [],
  stations: [],
  reputation: {},
  licenseLevel: 'basic',
  stats: {
    contractsCompleted: 0,
    totalTradeVolume: 0,
    totalDistance: 0,
    pirateEncounters: 0,
  },
});

// Generate enough configs to satisfy the pool requirement (need at least 3)
const allConfigs: ShipConfig[] = Array.from({ length: 20 }, (_, i) =>
  makeConfig(`ship-${i}`, 500_000 + i * 500_000),
);

// --- Tests ---

describe('generateLots', () => {
  it('returns exactly 3 lots', () => {
    const lots = ShipMarket.generateLots(allConfigs, 2_000_000);
    expect(lots).toHaveLength(3);
  });

  it('no duplicate ship ids', () => {
    // Run multiple times due to randomness
    for (let i = 0; i < 50; i++) {
      const lots = ShipMarket.generateLots(allConfigs, 2_000_000);
      const ids = lots.map((l) => l.config.id);
      expect(new Set(ids).size).toBe(3);
    }
  });

  it('guarantees one affordable lot on non-first market', () => {
    for (let i = 0; i < 50; i++) {
      const lots = ShipMarket.generateLots(allConfigs, 500_000);
      const affordable = lots.filter((l) => ShipMarket.canAfford(l, 500_000));
      expect(affordable.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('first market: all 3 lots affordable', () => {
    const balance = 3_000_000;
    for (let i = 0; i < 20; i++) {
      const lots = ShipMarket.generateLots(allConfigs, balance, [], true);
      const affordable = lots.filter((l) => ShipMarket.canAfford(l, balance));
      expect(affordable.length).toBe(3);
    }
  });

  it('each lot has correct ShipLot shape', () => {
    const lots = ShipMarket.generateLots(allConfigs, 2_000_000);
    for (const lot of lots) {
      expect(lot).toHaveProperty('config');
      expect(lot).toHaveProperty('condition');
      expect(lot).toHaveProperty('damage');
      expect(lot).toHaveProperty('price');
    }
  });
});

describe('canAfford', () => {
  const config = makeConfig('test', 1_000_000);
  const lot = makeLot(config, 900_000);

  it('returns true when balance >= price', () => {
    expect(ShipMarket.canAfford(lot, 1_000_000)).toBe(true);
    expect(ShipMarket.canAfford(lot, 900_000)).toBe(true);
  });

  it('returns false when balance < price', () => {
    expect(ShipMarket.canAfford(lot, 500_000)).toBe(false);
    expect(ShipMarket.canAfford(lot, 899_999)).toBe(false);
  });
});

describe('purchase', () => {
  const config = makeConfig('purchase-ship', 1_000_000, {
    speed: 5000,
    tankVolume: 100,
    fuelConsumption: 10,
    tractionSlots: 4,
    autopilot: true,
  });

  it('deducts price from balance', () => {
    const lot = makeLot(config, 800_000);
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.balance).toBe(1_200_000);
  });

  it('sets ship on playerData', () => {
    const lot = makeLot(config, 800_000);
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.ship).not.toBeNull();
    expect(result.ship!.id).toBe('purchase-ship');
    expect(result.ship!.name).toBe(config.name);
  });

  it('speed reflects engine damage', () => {
    const lot = makeLot(config, 800_000, { engine: 0.6 });
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.ship!.speed).toBe(Math.round(5000 * 0.6));
  });

  it('fuelConsumption reflects fuelSystem damage', () => {
    const lot = makeLot(config, 800_000, { fuelSystem: 0.5 });
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.ship!.fuelConsumption).toBe(Math.round(10 / 0.5));
  });

  it('autopilot is basic when config has autopilot and unit is present', () => {
    const lot = makeLot(config, 800_000, { autopilotUnit: true });
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.ship!.autopilot).toBe('basic');
  });

  it('autopilot is none when autopilotUnit is damaged', () => {
    const lot = makeLot(config, 800_000, { autopilotUnit: false });
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.ship!.autopilot).toBe('none');
  });

  it('autopilot is none when config has no autopilot', () => {
    const noAutopilotConfig = makeConfig('no-ap', 1_000_000, { autopilot: false });
    const lot = makeLot(noAutopilotConfig, 800_000, { autopilotUnit: true });
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.ship!.autopilot).toBe('none');
  });

  it('hullIntegrity is average of numeric damage fields', () => {
    const lot = makeLot(config, 800_000, {
      engine: 0.8,
      fuelSystem: 0.6,
      cargoHold: 0.4,
      armor: 0.6,
    });
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    const expected = Math.round(((0.8 + 0.6 + 0.4 + 0.6) / 4) * 100);
    expect(result.ship!.hullIntegrity).toBe(expected);
  });

  it('ship fuelLevel starts at 0', () => {
    const lot = makeLot(config, 800_000);
    const player = makePlayerData(2_000_000);
    const result = ShipMarket.purchase(lot, player);
    expect(result.ship!.fuelLevel).toBe(0);
  });

  it('does not mutate input playerData', () => {
    const lot = makeLot(config, 800_000);
    const player = makePlayerData(2_000_000);
    const originalBalance = player.balance;
    const originalShip = player.ship;
    ShipMarket.purchase(lot, player);
    expect(player.balance).toBe(originalBalance);
    expect(player.ship).toBe(originalShip);
  });
});

describe('getHopCost', () => {
  it('first hop is free', () => {
    expect(ShipMarket.getHopCost(0)).toBe(0);
  });

  it('second hop costs 10000', () => {
    expect(ShipMarket.getHopCost(1)).toBe(10_000);
  });

  it('third hop is rewarded ad (-1)', () => {
    expect(ShipMarket.getHopCost(2)).toBe(-1);
    expect(ShipMarket.isHopRewardedAd(2)).toBe(true);
  });

  it('fourth hop and beyond is blocked', () => {
    expect(ShipMarket.isHopBlocked(3)).toBe(true);
    expect(ShipMarket.isHopBlocked(99)).toBe(true);
  });
});
