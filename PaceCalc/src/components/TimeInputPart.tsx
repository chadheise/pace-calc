import { useRef } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
  TouchableOpacity,
  View,
} from "react-native";

import { useTheme } from "../theme";

type Props = {
  unit: "hr" | "min" | "sec";
  value: number;
  onChange: (value: number) => void;
};

export default function TimeInputPart(props: Props) {
  const { colors } = useTheme();
  const inputRef = useRef<TextInputInstance>(null);

  const focusTextInput = () => {
    inputRef.current?.focus();
  };

  const onChangeText = (text: string) => {
    props.onChange(Number(text));
  };

  return (
    <TouchableOpacity onPress={focusTextInput} style={styles.container}>
      <View style={styles.wrapper}>
        <TextInput
          keyboardAppearance="dark"
          keyboardType="number-pad"
          onChangeText={onChangeText}
          ref={inputRef}
          returnKeyType="done"
          style={styles.hiddenInput}
          value={props.value.toString()}
        />
        <Text style={[styles.text, { color: colors.time }]}>
          {props.value} {props.unit}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  hiddenInput: { height: 0, width: 0 },
  wrapper: { flexDirection: "row" },
  text: { fontSize: 28 },
  container: { marginVertical: 10 },
});
