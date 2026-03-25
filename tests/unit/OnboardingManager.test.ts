import { generateStartingBalance } from '@scripts/utils/GameMath';
import OnboardingManager from '@scripts/managers/OnboardingManager';
import { SceneData } from '@scripts/utils/SceneData';

jest.mock('@scripts/utils/GameMath', () => ({
  generateStartingBalance: jest.fn().mockReturnValue(1_000_000),
}));

// The 'cc' module is auto-mapped to tests/__mocks__/cc.ts via jest.config.js.
// director.loadScene is a jest.fn() in that mock.
import { director } from 'cc';

const mockGenerateStartingBalance = generateStartingBalance as jest.MockedFunction<
  typeof generateStartingBalance
>;

function makeInstance(): OnboardingManager {
  const instance = new OnboardingManager();
  return instance;
}

beforeEach(() => {
  jest.clearAllMocks();
  SceneData.balance = 0;
});

describe('_ensureBalance', () => {
  it('initializes _rolledBalance to 0 before any call', () => {
    const om = makeInstance();
    expect(om._rolledBalance).toBe(0);
    expect(mockGenerateStartingBalance).not.toHaveBeenCalled();
  });

  it('calls generateStartingBalance when balance is zero', () => {
    const om = makeInstance();
    om._ensureBalance();
    expect(mockGenerateStartingBalance).toHaveBeenCalledTimes(1);
    expect(om._rolledBalance).toBe(1_000_000);
  });

  it('does not re-roll when balance already set', () => {
    const om = makeInstance();
    om._rolledBalance = 500_000;
    om._ensureBalance();
    expect(mockGenerateStartingBalance).not.toHaveBeenCalled();
    expect(om._rolledBalance).toBe(500_000);
  });
});

describe('onSkip', () => {
  it('rolls balance when called before screen 3', () => {
    const om = makeInstance();
    // _rolledBalance is 0 — balance not yet rolled
    om.onSkip();
    expect(mockGenerateStartingBalance).toHaveBeenCalledTimes(1);
    expect(SceneData.balance).toBe(1_000_000);
    expect(director.loadScene).toHaveBeenCalledWith('CharacterCreation');
  });

  it('does not re-roll when called after screen 3', () => {
    const om = makeInstance();
    // Simulate that balance was already rolled on screen 3
    om._rolledBalance = 1_500_000;
    om.onSkip();
    expect(mockGenerateStartingBalance).not.toHaveBeenCalled();
    expect(SceneData.balance).toBe(1_500_000);
    expect(director.loadScene).toHaveBeenCalledWith('CharacterCreation');
  });
});
