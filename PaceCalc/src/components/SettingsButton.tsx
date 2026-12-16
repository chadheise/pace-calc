import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "../theme";

export default function SettingsButton() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityLabel="Settings"
      accessibilityRole="button"
      onPress={() => router.navigate("/settings")}
      style={({ pressed }) => [
        styles.button,
        {
          bottom: Math.max(insets.bottom, 8),
          right: insets.right + 8,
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
    height: 44,
    justifyContent: "center",
    position: "absolute",
    width: 44,
  },
});
