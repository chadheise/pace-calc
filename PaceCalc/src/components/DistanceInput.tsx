import { useRef } from "react";

import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
  TouchableOpacity,
  View,
} from "react-native";

import { sanitizeDistanceText } from "../utils/DistanceUtils";
import { useTheme } from "../theme";

type Props = {
  distance: string;
  unit: "km" | "mi";
  onChange: (distance: string) => void;
};

export default function DistanceInput(props: Props) {
  const { colors } = useTheme();
  const inputRef = useRef<TextInputInstance>(null);

  const focusTextInput = () => {
    inputRef.current?.focus();
  };

  const onChangeText = (text: string) => {
    text = sanitizeDistanceText(text);
    props.onChange(text);
  };

  const textInputValue = sanitizeDistanceText(props.distance);

  return (
    <TouchableOpacity
      onPress={focusTextInput}
      style={[styles.box, { borderColor: colors.distance }]}
    >
      <View style={styles.wrapper}>
        <TextInput
          keyboardAppearance="dark"
          keyboardType="numeric"
          ref={inputRef}
          returnKeyType="done"
          onChangeText={onChangeText}
          style={styles.hiddenInput}
          value={textInputValue}
        />
        <Text style={[styles.text, { color: colors.distance }]}>
          {textInputValue} {props.unit}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    alignSelf: "stretch",
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 5,
    minHeight: 50,
  },
  hiddenInput: { height: 0, width: 0 },
  wrapper: { flexDirection: "row" },
  text: { fontSize: 28 },
});
