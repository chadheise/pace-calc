import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";

import { setDarkMode, useTheme } from "../theme";

export default function Settings() {
  const { isDark, colors } = useTheme();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
    >
      <View style={[styles.row, { backgroundColor: colors.surface }]}>
        <Text style={[styles.label, { color: colors.text }]}>Dark mode</Text>
        <Switch
          accessibilityLabel="Dark mode"
          style={styles.switch}
          value={isDark}
          onValueChange={setDarkMode}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: "center",
    maxWidth: 600,
    padding: 16,
    width: "100%",
  },
  row: {
    alignItems: "center",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 56,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  label: {
    flexShrink: 1,
    fontSize: 17,
  },
  // Switch otherwise aligns itself to the top of the row.
  switch: {
    alignSelf: "center",
  },
});
