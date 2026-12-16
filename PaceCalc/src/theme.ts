import Storage from "expo-sqlite/kv-store";
import { Appearance as NativeAppearance, useColorScheme } from "react-native";

const STORAGE_KEY = "colorScheme";

const dark = {
  background: "#282828",
  surface: "#383838",
  border: "#8A8A8A",
  text: "#FFFFFF",
  muted: "#B8B8B8",
  distance: "#51DB96",
  time: "#FF6B63",
  pace: "#5BD4E5",
  race: "#F2A348",
};

const light: typeof dark = {
  background: "#FFFFFF",
  surface: "#F1F2F4",
  border: "#85898F",
  text: "#1A1A1A",
  muted: "#5F6368",
  distance: "#0B7A4B",
  time: "#C7352C",
  pace: "#0A7285",
  race: "#A35200",
};

/** Colors for the current light/dark mode. Re-renders when the mode changes. */
export function useTheme() {
  const isDark = useColorScheme() === "dark";
  return { isDark, colors: isDark ? dark : light };
}

export type Appearance = "auto" | "light" | "dark";

/** The saved choice. "auto", the default, follows the phone's setting. */
export function getAppearance(): Appearance {
  const saved = Storage.getItemSync(STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : "auto";
}

/** Switches the whole app, including native UI, and remembers the choice. */
export function setAppearance(appearance: Appearance) {
  NativeAppearance.setColorScheme(appearance);
  Storage.setItemSync(STORAGE_KEY, appearance);
}

/** Applies the saved choice when the app starts. */
export function restoreAppearance() {
  NativeAppearance.setColorScheme(getAppearance());
}
