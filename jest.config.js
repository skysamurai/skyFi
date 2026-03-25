/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.ts'],
  moduleNameMapper: {
    '^cc$': '<rootDir>/tests/__mocks__/cc.ts',
    '@scripts/(.*)': '<rootDir>/game/assets/scripts/$1',
  },
  collectCoverageFrom: [
    'game/assets/scripts/**/*.ts',
    '!game/assets/scripts/**/*.d.ts',
    // Cocos Component files require a Cocos runtime — covered by manual testing only.
    '!game/assets/scripts/ui/**/*.ts',
    '!game/assets/scripts/managers/OnboardingManager.ts',
    '!game/assets/scripts/managers/BootController.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 60,
      lines: 60,
    },
  },
};
