import Storage from "expo-sqlite/kv-store";
import { Appearance as NativeAppearance, useColorScheme } from "react-native";

const STORAGE_KEY = "colorScheme";

const dark = {
  background: "#282828",
  surface: "#383838",
  border: "#4A4A4A",
  text: "#FFFFFF",
  muted: "#B8B8B8",
  distance: "#51DB96",
  time: "#FF6B63",
  pace: "#5BD4E5",
  race: "#F2A348",
};

const light: typeof dark = {
  background: "#E4E6E9",
  surface: "#F3F4F6",
  border: "#C4C8CD",
  text: "#1A1A1A",
  muted: "#55595F",
  distance: "#086B41",
  time: "#B52D25",
  pace: "#08657A",
  race: "#8F4700",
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
