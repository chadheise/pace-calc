import {
  formatSecondsAsTime,
  isTimeTextComplete,
  kmPerHour,
  milesPerHour,
  sanitizeTimeText,
  secondsPerKm,
  secondsPerMile,
} from "../TimeUtils";
import { distanceStringToKm } from "../DistanceUtils";

const time = (hr: number, min: number, sec: number) => ({ hr, min, sec });

describe("formatSecondsAsTime", () => {
  describe("rounding rolls over instead of showing :60", () => {
    it.each([
      [419.9999, "7:00"],
      [419.6, "7:00"],
      [59.7, "1:00"],
      [59.4, "59 sec"],
      [3599.6, "1:00:00"],
      [3659.5, "1:01:00"],
    ])("%p -> %p", (seconds, expected) => {
      expect(formatSecondsAsTime(seconds)).toBe(expected);
    });
  });

  describe("minutes and seconds", () => {
    it.each([
      [60, "1:00"],
      [420, "7:00"],
      [425, "7:05"],
      [605, "10:05"],
      [3599, "59:59"],
    ])("%p -> %p (no leading zero on minutes)", (seconds, expected) => {
      expect(formatSecondsAsTime(seconds)).toBe(expected);
    });
  });

  describe("hours", () => {
    it.each([
      [3600, "1:00:00"],
      [3605, "1:00:05"],
      [3661, "1:01:01"],
      [4320, "1:12:00"],
      [10800, "3:00:00"],
    ])("%p -> %p (minutes and seconds padded)", (seconds, expected) => {
      expect(formatSecondsAsTime(seconds)).toBe(expected);
    });
  });

  describe("under a minute", () => {
    it.each([
      [1, "1 sec"],
      [5, "5 sec"],
      [45, "45 sec"],
    ])("%p -> %p (no leading zero)", (seconds, expected) => {
      expect(formatSecondsAsTime(seconds)).toBe(expected);
    });
  });

  describe("nothing to show", () => {
    it.each([[0], [0.3], [-5], [NaN]])("%p -> placeholder", (seconds) => {
      expect(formatSecondsAsTime(seconds)).toBe("–");
    });
  });
});

describe("sanitizeTimeText", () => {
  it.each([
    ["", "5", 59, ""],
    ["59", "5", 59, "59"],
    ["60", "6", 59, "6"],
    ["99", "9", 99, "99"],
    ["1.", "1", 59, "1"],
    ["-5", "", 59, "5"],
  ])("%p after %p (max %p) -> %p", (text, previous, max, expected) => {
    expect(sanitizeTimeText(text, previous, max)).toBe(expected);
  });
});

describe("isTimeTextComplete", () => {
  it.each([
    ["", 59, false],
    ["5", 59, false],
    ["6", 59, true],
    ["0", 59, false],
    ["05", 59, true],
    ["9", 99, false],
  ])("%p (max %p) -> %p", (text, max, expected) => {
    expect(isTimeTextComplete(text, max)).toBe(expected);
  });
});

describe("pace and speed", () => {
  it("1 mi in 7:00 is exactly 420 s/mi", () => {
    const km = distanceStringToKm("1", "mi");
    expect(secondsPerMile(time(0, 7, 0), km)).toBeCloseTo(420, 6);
    expect(formatSecondsAsTime(secondsPerMile(time(0, 7, 0), km))).toBe("7:00");
  });

  it("1 km in 5:00 is 5:00 /km and 8:03 /mi", () => {
    const km = distanceStringToKm("1", "km");
    expect(formatSecondsAsTime(secondsPerKm(time(0, 5, 0), km))).toBe("5:00");
    expect(formatSecondsAsTime(secondsPerMile(time(0, 5, 0), km))).toBe("8:03");
  });

  it("projects a marathon from a 7:00 mile without rounding drift", () => {
    const km = distanceStringToKm("1", "mi");
    const marathon = secondsPerMile(time(0, 7, 0), km) * 26.2;
    expect(marathon).toBeCloseTo(11004, 6);
    expect(formatSecondsAsTime(marathon)).toBe("3:03:24");
  });

  it("a 3:00:00 marathon is 6:52 /mi", () => {
    const km = distanceStringToKm("26.2", "mi");
    expect(formatSecondsAsTime(secondsPerMile(time(3, 0, 0), km))).toBe("6:52");
  });

  it("10 km in 1 hr is 10 km/hr and ~6.21 mi/hr", () => {
    const km = distanceStringToKm("10", "km");
    expect(kmPerHour(time(1, 0, 0), km)).toBeCloseTo(10, 6);
    expect(milesPerHour(time(1, 0, 0), km)).toBeCloseTo(6.2137, 4);
  });

  it("returns 0 when distance or time is 0", () => {
    expect(secondsPerKm(time(0, 7, 0), 0)).toBe(0);
    expect(secondsPerMile(time(0, 7, 0), 0)).toBe(0);
    expect(kmPerHour(time(0, 0, 0), 5)).toBe(0);
    expect(milesPerHour(time(0, 0, 0), 5)).toBe(0);
  });

  it("empty inputs display the placeholder", () => {
    const km = distanceStringToKm("1", "mi");
    expect(formatSecondsAsTime(secondsPerMile(time(0, 0, 0), km))).toBe("–");
    expect(formatSecondsAsTime(secondsPerMile(time(0, 7, 0), 0))).toBe("–");
  });
});
