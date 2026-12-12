/*
 * @flow strict
 */
import React, { Component, useRef } from "react";

import {
  AppRegistry,
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { sanitizeDistanceText } from "../utils/DistanceUtils";
import { colors, sharedStyles } from "../utils/styles";

type Props = {
  distance: string,
  unit: "km" | "mi",
  onChange: (distance: string) => void,
  onFocus: () => void,
};

export default function DistanceInput(props: Props): React.Node {
  const inputRef = useRef<TextInput>(null);

  const focusTextInput = () => {
    inputRef.current.focus();
    props.onFocus();
  };

  const onChangeText = (text: string) => {
    text = sanitizeDistanceText(text);
    props.onChange(text);
  };

  const textInputValue = sanitizeDistanceText(props.distance);

  return (
    <TouchableOpacity
      onPress={focusTextInput}
      style={[sharedStyles.mainButton, styles.button]}
    >
      <View style={sharedStyles.wrapper}>
        <TextInput
          keyboardAppearance="dark"
          keyboardType="numeric"
          ref={inputRef}
          returnKeyType="done"
          onChangeText={onChangeText}
          style={sharedStyles.hiddenTextInput}
          value={textInputValue}
        />
        <Text style={[sharedStyles.text, styles.text]}>
          {textInputValue} {props.unit}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderColor: colors.accent1,
  },
  text: {
    color: colors.accent1,
  },
});

AppRegistry.registerComponent("DistanceInput", () => DistanceInput);
