import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "../theme";
import {
  distanceStringToKmString,
  distanceStringToMiString,
  sanitizeDistanceText,
  type Unit,
} from "../utils/DistanceUtils";
import InputField from "./InputField";

type Props = {
  distance: string;
  unit: Unit;
  onChange: (distance: string, unit: Unit) => void;
  onNext: () => void;
};

/** Miles and kilometers side by side. Editing either one updates the other. */
export default function DistanceInput(props: Props) {
  const { distance, unit, onChange, onNext } = props;
  const { colors } = useTheme();
  const shared = {
    color: colors.distance,
    keyboardType: "decimal-pad",
    onSubmitEditing: onNext,
    returnKeyType: "next",
  } as const;

  return (
    <View style={styles.row}>
      <InputField
        {...shared}
        label="miles"
        value={distanceStringToMiString(distance, unit)}
        onChangeText={(text) => onChange(sanitizeDistanceText(text), "mi")}
      />
      <Text style={[styles.equals, { color: colors.muted }]}>=</Text>
      <InputField
        {...shared}
        label="km"
        value={distanceStringToKmString(distance, unit)}
        onChangeText={(text) => onChange(sanitizeDistanceText(text), "km")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  equals: {
    fontSize: 22,
  },
});
