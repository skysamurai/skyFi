import SaveManager from '@scripts/managers/SaveManager';
import { PlayerData } from '@scripts/utils/Types';

function createMockStorage() {
  const store: Record<string, string> = {};
  return {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => { store[k] = v; },
    removeItem: (k: string) => { delete store[k]; },
  };
}

beforeEach(() => {
  (SaveManager as any)['_instance'] = null;
});

describe('loadPlayerData', () => {
  it('returns null when no key', () => {
    const mockStorage = createMockStorage();
    const sm = new (SaveManager as any)(mockStorage);
    expect(sm.loadPlayerData()).toBeNull();
  });

  it('returns null on corrupted JSON', () => {
    const mockStorage = createMockStorage();
    mockStorage.setItem('skyfi_player', 'not-json');
    const sm = new (SaveManager as any)(mockStorage);
    expect(sm.loadPlayerData()).toBeNull();
  });
});

describe('savePlayerData', () => {
  it('roundtrip preserves all fields', () => {
    const mockStorage = createMockStorage();
    const sm = new (SaveManager as any)(mockStorage);
    const data: PlayerData = {
      name: 'Alex',
      gender: 'male',
      balance: 1000000,
      currentPlanet: 'earth',
      ship: {
        id: 'ship_01',
        name: 'Falcon',
        fuelLevel: 100,
        tankVolume: 200,
        speed: 5000,
        fuelConsumption: 2,
        tractionSlots: 4,
        usedSlots: 0,
        autopilot: 'none',
        hullIntegrity: 100,
      },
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
    };
    sm.savePlayerData(data);
    const loaded = sm.loadPlayerData();
    expect(loaded).toEqual(data);
  });

  it('does not throw on storage failure', () => {
    const failStorage = {
      getItem: (_k: string) => null,
      setItem: (_k: string, _v: string) => { throw new Error('quota exceeded'); },
      removeItem: (_k: string) => {},
    };
    const sm = new (SaveManager as any)(failStorage);
    expect(() => sm.savePlayerData({ name: 'Alex', gender: 'male' } as any)).not.toThrow();
  });
});

describe('hasPlayerData', () => {
  it('returns false when no key', () => {
    const mockStorage = createMockStorage();
    const sm = new (SaveManager as any)(mockStorage);
    expect(sm.hasPlayerData()).toBe(false);
  });

  it('returns false for partial data without name', () => {
    const mockStorage = createMockStorage();
    mockStorage.setItem('skyfi_player', JSON.stringify({ gender: 'male', balance: 100 }));
    const sm = new (SaveManager as any)(mockStorage);
    expect(sm.hasPlayerData()).toBe(false);
  });

  it('returns true for valid data with name and gender', () => {
    const mockStorage = createMockStorage();
    mockStorage.setItem('skyfi_player', JSON.stringify({ name: 'Alex', gender: 'male', balance: 100 }));
    const sm = new (SaveManager as any)(mockStorage);
    expect(sm.hasPlayerData()).toBe(true);
  });
});

describe('hasPartialPlayerData', () => {
  it('returns true when name is missing but gender exists', () => {
    const mockStorage = createMockStorage();
    mockStorage.setItem('skyfi_player', JSON.stringify({ gender: 'female', balance: 500 }));
    const sm = new (SaveManager as any)(mockStorage);
    expect(sm.hasPartialPlayerData()).toBe(true);
  });

  it('returns false for complete data', () => {
    const mockStorage = createMockStorage();
    mockStorage.setItem('skyfi_player', JSON.stringify({ name: 'Alex', gender: 'male', balance: 100 }));
    const sm = new (SaveManager as any)(mockStorage);
    expect(sm.hasPartialPlayerData()).toBe(false);
  });
});
