import { StyleSheet, Text } from "react-native";

import { useTheme } from "../theme";

export default function Header({ title }: { title: string }) {
  const { colors } = useTheme();
  return (
    <Text
      accessibilityRole="header"
      style={[styles.header, { color: colors.text }]}
    >
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 18,
  },
});
