/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.ts'],
  moduleNameMapper: {
    '@scripts/(.*)': '<rootDir>/game/assets/scripts/$1',
  },
  collectCoverageFrom: [
    'game/assets/scripts/**/*.ts',
    '!game/assets/scripts/**/*.d.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 60,
      lines: 60,
    },
  },
};
