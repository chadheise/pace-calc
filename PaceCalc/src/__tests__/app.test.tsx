import Storage from "expo-sqlite/kv-store";
import { fireEvent, renderRouter, screen } from "expo-router/testing-library";
import { Appearance } from "react-native";

const type = (label: string, text: string) =>
  fireEvent.changeText(screen.getByLabelText(label), text);

describe("app", () => {
  beforeEach(async () => {
    await renderRouter("./src/app");
  });

  it("shows pace and race times for the entered run", async () => {
    await type("miles", "1");
    await type("minutes", "7");
    expect(screen.getByLabelText("min/mi: 7:00")).toBeTruthy();
    expect(screen.getByLabelText("26.2 mi: 3:03:24")).toBeTruthy();
  });

  it("keeps miles and km in sync", async () => {
    await type("km", "10");
    expect(screen.getByLabelText("miles").props.value).toBe("6.21");
    await type("miles", "");
    expect(screen.getByLabelText("km").props.value).toBe("");
  });

  it("fills in the distance from a preset", async () => {
    await fireEvent.press(screen.getByRole("button", { name: "5 km" }));
    expect(screen.getByLabelText("km").props.value).toBe("5");
  });

  it("opens settings from the gear and remembers dark mode", async () => {
    const setColorScheme = jest
      .spyOn(Appearance, "setColorScheme")
      .mockImplementation(() => {});
    await fireEvent.press(screen.getByRole("button", { name: "Settings" }));
    expect(screen).toHavePathname("/settings");
    await fireEvent(screen.getByLabelText("Dark mode"), "valueChange", true);
    expect(setColorScheme).toHaveBeenCalledWith("dark");
    expect(Storage.setItemSync).toHaveBeenCalledWith("colorScheme", "dark");
  });
});
