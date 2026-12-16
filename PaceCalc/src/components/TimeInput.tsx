import { type RefObject, useRef } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  type TextInputInstance,
  View,
} from "react-native";

import { useTheme } from "../theme";
import {
  isTimeTextComplete,
  sanitizeTimeText,
  TIME_MAX,
} from "../utils/TimeUtils";
import InputField from "./InputField";

/** The time as typed, so that an untouched field can stay empty. */
export type TimeText = { hr: string; min: string; sec: string };

type Props = {
  time: TimeText;
  onChange: (time: TimeText) => void;
  hourRef: RefObject<TextInputInstance | null>;
};

/**
 * Hours, minutes and seconds. Focus moves along as each part is filled in, and
 * the keyboard closes after the seconds to reveal the results.
 */
export default function TimeInput({ time, onChange, hourRef }: Props) {
  const { colors } = useTheme();
  const minuteRef = useRef<TextInputInstance>(null);
  const secondRef = useRef<TextInputInstance>(null);

  const fieldProps = (
    part: keyof TimeText,
    previous: RefObject<TextInputInstance | null> | null,
    next: RefObject<TextInputInstance | null> | null,
  ) => {
    const goNext = () => (next ? next.current?.focus() : Keyboard.dismiss());
    return {
      color: colors.time,
      keyboardType: "number-pad",
      onChangeText: (typed: string) => {
        const text = sanitizeTimeText(typed, time[part], TIME_MAX[part]);
        onChange({ ...time, [part]: text });
        const deleted = time[part].startsWith(typed);
        if (!deleted && isTimeTextComplete(text, TIME_MAX[part])) goNext();
      },
      onKeyPress: (event: { nativeEvent: { key: string } }) => {
        if (event.nativeEvent.key === "Backspace" && time[part] === "") {
          previous?.current?.focus();
        }
      },
      onSubmitEditing: goNext,
      returnKeyType: next ? "next" : "done",
      value: time[part],
    } as const;
  };

  const colon = <Text style={[styles.colon, { color: colors.muted }]}>:</Text>;

  return (
    <View style={styles.row}>
      <InputField
        {...fieldProps("hr", null, minuteRef)}
        label="hours"
        ref={hourRef}
      />
      {colon}
      <InputField
        {...fieldProps("min", hourRef, secondRef)}
        label="minutes"
        ref={minuteRef}
      />
      {colon}
      <InputField
        {...fieldProps("sec", minuteRef, null)}
        label="seconds"
        ref={secondRef}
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
  colon: {
    fontSize: 22,
  },
});
