module.exports = {
  root: true,
  extends: '@react-native',
  env: {
    jest: true,
    node: true,
  },
  globals: {
    device: 'readonly',
    element: 'readonly',
    by: 'readonly',
    expect: 'readonly',
  },
};
