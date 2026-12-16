import { fireEvent, render, screen } from "@testing-library/react-native";
import { useRef, useState } from "react";
import { Keyboard, TextInput, type TextInputInstance } from "react-native";

import type { TimeText } from "../../utils/lastRun";
import TimeInput from "../TimeInput";

// React Native's Jest setup shares one focus mock between all inputs.
const focus: jest.Mock = (TextInput as any).prototype.focus;
const lastFocused = () =>
  focus.mock.contexts.at(-1)?.props.accessibilityLabel ?? null;

function Harness({ initial }: { initial: Partial<TimeText> }) {
  const [time, setTime] = useState({ hr: "", min: "", sec: "", ...initial });
  const hourRef = useRef<TextInputInstance>(null);
  return <TimeInput time={time} onChange={setTime} hourRef={hourRef} />;
}

const type = (label: string, text: string) =>
  fireEvent.changeText(screen.getByLabelText(label), text);

describe("TimeInput", () => {
  beforeEach(() => focus.mockClear());

  it("moves on once a part is complete", async () => {
    await render(<Harness initial={{}} />);
    await type("minutes", "2");
    expect(lastFocused()).toBeNull();
    await type("minutes", "25");
    expect(lastFocused()).toBe("seconds");
  });

  it("moves on after a single digit that cannot start a larger value", async () => {
    await render(<Harness initial={{ min: "25" }} />);
    await type("minutes", "7");
    expect(lastFocused()).toBe("seconds");
  });

  it("stays put while deleting", async () => {
    await render(<Harness initial={{ min: "25" }} />);
    await type("minutes", "2");
    await type("minutes", "");
    expect(lastFocused()).toBeNull();
  });

  it("goes back when backspacing in an empty part", async () => {
    await render(<Harness initial={{}} />);
    await fireEvent(screen.getByLabelText("seconds"), "keyPress", {
      nativeEvent: { key: "Backspace" },
    });
    expect(lastFocused()).toBe("minutes");
  });

  it("closes the keyboard once the seconds are complete", async () => {
    const dismiss = jest.spyOn(Keyboard, "dismiss").mockImplementation();
    await render(<Harness initial={{}} />);
    await type("seconds", "3");
    expect(dismiss).not.toHaveBeenCalled();
    await type("seconds", "30");
    expect(dismiss).toHaveBeenCalledTimes(1);
  });
});
