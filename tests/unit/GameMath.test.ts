import {
  calculateDistance,
  calculateFuelRequired,
  calculateTravelTime,
  effectiveFuelConsumption,
  effectiveSpeed,
  generateStartingBalance,
} from '@scripts/utils/GameMath';
import { BALANCE_MAX, BALANCE_MIN, MIN_TRAVEL_TIME_SECONDS } from '@scripts/utils/Types';

describe('calculateDistance', () => {
  it('returns 0 for same coordinates', () => {
    expect(calculateDistance(0, 0, 0, 0)).toBe(0);
  });

  it('calculates Earth→Luna distance from config coords', () => {
    // Earth: (14, -3), Luna: (11, -2)
    const dist = calculateDistance(14, -3, 11, -2);
    expect(dist).toBe(3000); // sqrt(9+1) ≈ 3.16 → round(3.16)*1000 = 3000
  });

  it('multiplies by DISTANCE_MULTIPLIER', () => {
    const dist = calculateDistance(0, 0, 3, 4);
    expect(dist).toBe(5000); // sqrt(9+16) = 5 → 5*1000
  });
});

describe('effectiveSpeed', () => {
  it('returns base speed with 0 slots used', () => {
    expect(effectiveSpeed(5000, 0)).toBe(5000);
  });

  it('reduces speed by 5% per slot', () => {
    expect(effectiveSpeed(5000, 2)).toBe(4500); // 5000 * (1 - 0.10)
  });
});

describe('effectiveFuelConsumption', () => {
  it('returns base consumption with 0 slots used', () => {
    expect(effectiveFuelConsumption(2, 0)).toBe(2);
  });

  it('increases consumption by 8% per slot', () => {
    expect(effectiveFuelConsumption(2, 1)).toBeCloseTo(2.16); // 2 * 1.08
  });
});

describe('calculateTravelTime', () => {
  it('returns minimum travel time for short routes', () => {
    const time = calculateTravelTime(1000, 5000);
    expect(time).toBe(MIN_TRAVEL_TIME_SECONDS);
  });

  it('returns distance/speed for long routes', () => {
    const time = calculateTravelTime(1_000_000, 5000);
    expect(time).toBe(200);
  });

  it('throws if speed is 0', () => {
    expect(() => calculateTravelTime(1000, 0)).toThrow();
  });
});

describe('calculateFuelRequired', () => {
  it('calculates fuel for a route', () => {
    // distance 5000, consumption 2 per 1000 units → 10 fuel
    expect(calculateFuelRequired(5000, 2)).toBe(10);
  });
});

describe('generateStartingBalance', () => {
  it('always returns a value within [BALANCE_MIN, BALANCE_MAX]', () => {
    for (let i = 0; i < 1000; i++) {
      const result = generateStartingBalance();
      expect(result).toBeGreaterThanOrEqual(BALANCE_MIN);
      expect(result).toBeLessThanOrEqual(BALANCE_MAX);
    }
  });

  it('always returns an integer', () => {
    for (let i = 0; i < 100; i++) {
      expect(Number.isInteger(generateStartingBalance())).toBe(true);
    }
  });
});
