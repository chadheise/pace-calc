import { type Ref, useImperativeHandle, useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
  type TextInputProps,
} from "react-native";

import { useTheme } from "../theme";

type Props = Omit<TextInputProps, "style"> & {
  label: string;
  color: string;
  ref?: Ref<TextInputInstance>;
};

/** A large number field. Tapping anywhere in the box starts editing. */
export default function InputField({ label, color, ref, ...props }: Props) {
  const { isDark, colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<TextInputInstance>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  return (
    <Pressable
      accessible={false}
      onPress={() => inputRef.current?.focus()}
      style={[
        styles.field,
        {
          backgroundColor: colors.surface,
          borderColor: color,
          // Thicker while editing; the padding keeps the layout from shifting.
          borderWidth: focused ? 3 : 1,
          padding: focused ? 5 : 7,
        },
      ]}
    >
      <TextInput
        accessibilityLabel={label}
        keyboardAppearance={isDark ? "dark" : "light"}
        maxFontSizeMultiplier={1.2}
        placeholder="0"
        placeholderTextColor={colors.muted}
        selectTextOnFocus
        selectionColor={color}
        // Let onSubmitEditing decide where focus goes, so the keyboard stays up.
        submitBehavior="submit"
        {...props}
        ref={inputRef}
        onBlur={() => setFocused(false)}
        onFocus={() => setFocused(true)}
        style={[styles.input, { color }]}
      />
      <Text
        maxFontSizeMultiplier={1.4}
        style={[styles.label, { color: colors.muted }]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: {
    alignItems: "center",
    borderRadius: 12,
    flex: 1,
  },
  input: {
    fontSize: 28,
    fontVariant: ["tabular-nums"],
    fontWeight: "600",
    padding: 0,
    textAlign: "center",
    width: "100%",
  },
  label: {
    fontSize: 14,
  },
});
