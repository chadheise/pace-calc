import Storage from "expo-sqlite/kv-store";

import { sanitizeDistanceText, type Unit } from "./DistanceUtils";
import { sanitizeTimeText, TIME_MAX } from "./TimeUtils";

const STORAGE_KEY = "lastRun";

/** What the user typed. Text, so that an untouched field can stay empty. */
export type TimeText = { hr: string; min: string; sec: string };
export type Run = { distance: string; unit: Unit; time: TimeText };

const DEFAULT_RUN: Run = {
  distance: "1",
  unit: "mi",
  time: { hr: "", min: "", sec: "" },
};

export function saveLastRun(run: Run) {
  Storage.setItemSync(STORAGE_KEY, JSON.stringify(run));
}

/** The last entered run, or the default if there is none or it is unreadable. */
export function loadLastRun(): Run {
  try {
    const saved = JSON.parse(Storage.getItemSync(STORAGE_KEY) ?? "null");
    if (!saved) return DEFAULT_RUN;
    const part = (key: keyof TimeText) =>
      sanitizeTimeText(saved.time[key], "", TIME_MAX[key]);
    return {
      distance: sanitizeDistanceText(saved.distance),
      unit: saved.unit === "km" ? "km" : "mi",
      time: { hr: part("hr"), min: part("min"), sec: part("sec") },
    };
  } catch {
    return DEFAULT_RUN;
  }
}
