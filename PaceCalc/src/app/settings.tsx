import { SymbolView } from "expo-symbols";
import { useState } from "react";
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  type Appearance,
  getAppearance,
  setAppearance,
  useTheme,
} from "../theme";

const OPTIONS: { value: Appearance; label: string }[] = [
  { value: "auto", label: "Auto (match phone)" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const SITE = "www.nibblybits.dev";
const PRIVACY_URL = "https://nibblybits.dev/pacecalc/privacy/";

export default function Settings() {
  const { isDark, colors } = useTheme();
  const [appearance, setSelected] = useState(getAppearance);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
    >
      <Text
        accessibilityRole="header"
        style={[styles.header, { color: colors.muted }]}
      >
        Appearance
      </Text>
      <View style={[styles.group, { backgroundColor: colors.surface }]}>
        {OPTIONS.map(({ value, label }, index) => (
          <Pressable
            key={value}
            accessibilityRole="radio"
            accessibilityState={{ checked: appearance === value }}
            onPress={() => {
              setAppearance(value);
              setSelected(value);
            }}
            style={({ pressed }) => [
              styles.row,
              index > 0 && {
                borderTopColor: colors.border,
                borderTopWidth: StyleSheet.hairlineWidth,
              },
              { opacity: pressed ? 0.5 : 1 },
            ]}
          >
            <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
            {appearance === value && (
              <SymbolView
                name={{ ios: "checkmark", android: "check" }}
                size={20}
                tintColor={colors.distance}
              />
            )}
          </Pressable>
        ))}
      </View>

      <Text
        accessibilityRole="header"
        style={[styles.header, styles.nextHeader, { color: colors.muted }]}
      >
        About
      </Text>
      <View style={[styles.group, { backgroundColor: colors.surface }]}>
        <Pressable
          accessibilityRole="link"
          onPress={() => Linking.openURL(PRIVACY_URL)}
          style={({ pressed }) => [styles.row, { opacity: pressed ? 0.5 : 1 }]}
        >
          <Text style={[styles.label, { color: colors.text }]}>
            Privacy Policy
          </Text>
          <SymbolView
            name={{ ios: "arrow.up.right", android: "open_in_new" }}
            size={16}
            tintColor={colors.muted}
          />
        </Pressable>
      </View>

      <Pressable
        accessibilityLabel={`Nibbly Bits, ${SITE}`}
        accessibilityRole="link"
        onPress={() => Linking.openURL(`https://${SITE}/`)}
        style={({ pressed }) => [styles.maker, { opacity: pressed ? 0.5 : 1 }]}
      >
        <Image
          accessible={false}
          source={
            isDark
              ? require("../../assets/nibbly-bits-dark.png")
              : require("../../assets/nibbly-bits.png")
          }
        />
        <Text style={[styles.makerLink, { color: colors.pace }]}>{SITE}</Text>
      </Pressable>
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
  header: {
    fontSize: 15,
    marginBottom: 8,
    marginLeft: 16,
  },
  nextHeader: {
    marginTop: 28,
  },
  group: {
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 52,
    paddingVertical: 8,
  },
  label: {
    flexShrink: 1,
    fontSize: 17,
  },
  maker: {
    alignItems: "center",
    alignSelf: "center",
    gap: 10,
    marginTop: 32,
    padding: 8,
  },
  makerLink: {
    fontSize: 15,
    textDecorationLine: "underline",
  },
});
