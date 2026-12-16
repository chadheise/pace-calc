import { Pressable, StyleSheet, Text } from "react-native";

import { useTheme } from "../theme";

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function DistanceButton({ label, selected, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: selected ? colors.distance : "transparent",
          borderColor: colors.distance,
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Text
        adjustsFontSizeToFit
        numberOfLines={1}
        style={[
          styles.text,
          { color: selected ? colors.background : colors.distance },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Three per row at any screen width.
  button: {
    alignItems: "center",
    borderRadius: 22,
    borderWidth: 1,
    flexBasis: "30%",
    flexGrow: 1,
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
  },
});
