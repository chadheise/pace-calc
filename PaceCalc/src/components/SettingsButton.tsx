import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "../theme";

const SIZE = 44;

export default function SettingsButton() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  // iPhone Duo's outer screen keeps a strip on the right clear of content. The
  // button goes there if it fits, so that it doesn't cover the results.
  const right =
    insets.right >= SIZE ? (insets.right - SIZE) / 2 : insets.right + 8;

  return (
    <Pressable
      accessibilityLabel="Settings"
      accessibilityRole="button"
      onPress={() => router.navigate("/settings")}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.background,
          bottom: Math.max(insets.bottom, 8),
          right,
          opacity: pressed ? 0.5 : 1,
        },
      ]}
    >
      <SymbolView
        name={{ ios: "gearshape", android: "settings" }}
        size={22}
        tintColor={colors.muted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: SIZE / 2,
    height: SIZE,
    justifyContent: "center",
    position: "absolute",
    width: SIZE,
  },
});
