import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "../theme";

type Props = {
  label: string;
  value: string;
  color: string;
};

/** A read-only result. Deliberately unboxed so only inputs look tappable. */
export default function ResultBlock({ label, value, color }: Props) {
  const { colors } = useTheme();
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[styles.block, { borderBottomColor: colors.surface }]}
    >
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      <Text
        adjustsFontSizeToFit
        numberOfLines={1}
        style={[styles.value, { color }]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    alignItems: "center",
    borderBottomWidth: 1,
    flexDirection: "row",
    gap: 8,
    justifyContent: "space-between",
    minHeight: 40,
    paddingVertical: 4,
    width: "47%",
  },
  label: {
    fontSize: 15,
  },
  value: {
    flexShrink: 1,
    fontSize: 20,
    fontVariant: ["tabular-nums"],
    fontWeight: "600",
  },
});
