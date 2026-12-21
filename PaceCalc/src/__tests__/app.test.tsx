import Storage from "expo-sqlite/kv-store";
import { fireEvent, renderRouter, screen } from "expo-router/testing-library";
import { Appearance, Linking } from "react-native";

const type = (label: string, text: string) =>
  fireEvent.changeText(screen.getByLabelText(label), text);

describe("app", () => {
  beforeEach(async () => {
    Storage.clearSync();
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

  it("remembers the last distance and time", async () => {
    await type("km", "10");
    await type("minutes", "45");
    await screen.unmount();
    await renderRouter("./src/app");
    expect(screen.getByLabelText("km").props.value).toBe("10");
    expect(screen.getByLabelText("minutes").props.value).toBe("45");
  });

  it("opens settings from the gear and remembers the appearance", async () => {
    const setColorScheme = jest
      .spyOn(Appearance, "setColorScheme")
      .mockImplementation(() => {});
    await fireEvent.press(screen.getByRole("button", { name: "Settings" }));
    expect(screen).toHavePathname("/settings");
    expect(screen.getByRole("radio", { name: /^Auto/ })).toBeChecked();

    for (const [name, value] of [
      ["Dark", "dark"],
      [/^Auto/, "auto"],
    ] as const) {
      await fireEvent.press(screen.getByRole("radio", { name }));
      expect(screen.getByRole("radio", { name })).toBeChecked();
      expect(setColorScheme).toHaveBeenLastCalledWith(value);
      expect(Storage.getItemSync("colorScheme")).toBe(value);
    }
  });

  it("links to the privacy policy and Nibbly Bits from settings", async () => {
    const openURL = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await fireEvent.press(screen.getByRole("button", { name: "Settings" }));
    await fireEvent.press(screen.getByRole("link", { name: "Privacy Policy" }));
    expect(openURL).toHaveBeenLastCalledWith(
      "https://nibblybits.dev/pacecalc/privacy/",
    );
    await fireEvent.press(screen.getByRole("link", { name: /Nibbly Bits/ }));
    expect(openURL).toHaveBeenLastCalledWith("https://www.nibblybits.dev/");
  });
});
