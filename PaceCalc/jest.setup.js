// Native storage is not available in Jest, so keep values in memory.
jest.mock("expo-sqlite/kv-store", () => {
  const values = new Map();
  return {
    __esModule: true,
    default: {
      clearSync: () => values.clear(),
      getItemSync: (key) => values.get(key) ?? null,
      setItemSync: (key, value) => values.set(key, value),
    },
  };
});
