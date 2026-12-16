import Storage from "expo-sqlite/kv-store";

import { loadLastRun, saveLastRun } from "../lastRun";

const defaultRun = {
  distance: "1",
  unit: "mi",
  time: { hr: "", min: "", sec: "" },
};

describe("last run", () => {
  beforeEach(() => Storage.clearSync());

  it("starts with the default", () => {
    expect(loadLastRun()).toEqual(defaultRun);
  });

  it("restores what was saved", () => {
    const run = {
      distance: "10",
      unit: "km" as const,
      time: { hr: "", min: "45", sec: "05" },
    };
    saveLastRun(run);
    expect(loadLastRun()).toEqual(run);
  });

  it.each(["not json", "{}", '{"distance":5,"time":null}'])(
    "falls back to the default for unreadable data: %s",
    (saved) => {
      Storage.setItemSync("lastRun", saved);
      expect(loadLastRun()).toEqual(defaultRun);
    },
  );
});
