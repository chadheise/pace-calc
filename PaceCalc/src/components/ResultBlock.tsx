import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

import { useTheme } from "../theme";

type Props = {
  label: string;
  value: string;
  color: string;
  /** Puts the label after the value, for units such as "7:00 min/mi". */
  labelLast?: boolean;
};

/** A read-only result. Deliberately unboxed so only inputs look tappable. */
export default function ResultBlock({
  label,
  value,
  color,
  labelLast = false,
}: Props) {
  const { colors } = useTheme();
  // Two columns normally, one when the phone is set to a large text size.
  const width = useWindowDimensions().fontScale > 1.3 ? "100%" : "47%";
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[
        styles.block,
        { borderBottomColor: colors.border, width },
        labelLast && styles.labelLast,
      ]}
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
  },
  // Reversed, so the main axis starts at the right edge.
  labelLast: {
    flexDirection: "row-reverse",
    justifyContent: "flex-end",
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
