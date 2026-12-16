import type { Time } from "../utils/TimeUtils";

import { useTheme } from "../theme";
import TimeInputPart from "./TimeInputPart";
import { StyleSheet, View } from "react-native";

type Props = {
  time: Time;
  onChange: (time: Time) => void;
};

export default function TimeInput(props: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.box, { borderColor: colors.time }]}>
      <TimeInputPart
        unit="hr"
        value={props.time.hr}
        onChange={(val) =>
          props.onChange({
            hr: val,
            min: props.time.min,
            sec: props.time.sec,
          })
        }
      />
      <TimeInputPart
        unit="min"
        value={props.time.min}
        onChange={(val) =>
          props.onChange({
            hr: props.time.hr,
            min: val,
            sec: props.time.sec,
          })
        }
      />
      <TimeInputPart
        unit="sec"
        value={props.time.sec}
        onChange={(val) =>
          props.onChange({
            hr: props.time.hr,
            min: props.time.min,
            sec: val,
          })
        }
      />
    </View>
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
});
