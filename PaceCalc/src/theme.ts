import { useColorScheme } from "react-native";

const dark = {
  background: "#282828",
  surface: "#383838",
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
