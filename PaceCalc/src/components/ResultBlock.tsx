import { StyleSheet, Text, View } from "react-native";

import { sharedStyles } from "../utils/styles";

type Props = {
  text: string;
  color: string;
};

export default function ResultBlock({ text, color }: Props) {
  return (
    <View
      style={[
        sharedStyles.mainButton,
        sharedStyles.splitBlock,
        { borderColor: color },
      ]}
    >
      <Text style={[styles.text, { color }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
  },
});
