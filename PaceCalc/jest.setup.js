// Native storage is not available in Jest.
jest.mock("expo-sqlite/kv-store", () => ({
  __esModule: true,
  default: { getItemSync: jest.fn(() => null), setItemSync: jest.fn() },
}));
