const jestPreset = require('jest-expo/jest-preset');

module.exports = {
  ...jestPreset,
  testEnvironment: 'jsdom',
  transformIgnorePatterns: [
    'node_modules/(?!(jest-)?react-native'
      + '|@react-native'
      + '|@react-navigation'
      + '|expo(nent)?'
      + '|@expo(nent)?/.*'
      + '|react-clone-referenced-element'
      + '|react-native-vector-icons'
      + '|@react-native-community'
      + '|expo-modules-core'
      + '|react-native-reanimated'
      + ')/',
  ],
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  moduleNameMapper: {
    '\\.svg$': '<rootDir>/__mocks__/fileMock.js',
    '\\.png$': '<rootDir>/__mocks__/fileMock.js',
  },
  transform: {
  '^.+\\.[jt]sx?$': 'ts-jest', // ✅ todos los JS/TS/JSX/TSX via ts-jest
},
};