import {
  distanceStringToKm,
  distanceStringToKmString,
  distanceStringToMiString,
  kmToMiles,
  milesToKm,
  round,
  sanitizeDistanceText,
} from "../DistanceUtils";

describe("unit conversion", () => {
  it("converts miles to km and back", () => {
    expect(milesToKm(1)).toBeCloseTo(1.609344, 9);
    expect(kmToMiles(1.609344)).toBeCloseTo(1, 9);
    expect(kmToMiles(milesToKm(26.2))).toBeCloseTo(26.2, 9);
  });

  it("rounds to the given decimal places", () => {
    expect(round(1.609344, 2)).toBe(1.61);
    expect(round(6.21371, 2)).toBe(6.21);
    expect(round(5, 2)).toBe(5);
  });
});

describe("distanceStringToKm", () => {
  it("uses the exact conversion, not the 2-decimal display value", () => {
    expect(distanceStringToKm("1", "mi")).toBeCloseTo(1.609344, 9);
    expect(distanceStringToKm("26.2", "mi")).toBeCloseTo(42.1648128, 9);
  });

  it("passes km through unchanged", () => {
    expect(distanceStringToKm("5", "km")).toBe(5);
    expect(distanceStringToKm("21.1", "km")).toBe(21.1);
  });

  it("treats empty input as 0", () => {
    expect(distanceStringToKm("", "mi")).toBe(0);
    expect(distanceStringToKm("", "km")).toBe(0);
  });
});

describe("display strings", () => {
  it("rounds the converted value to 2 decimals", () => {
    expect(distanceStringToKmString("1", "mi")).toBe("1.61");
    expect(distanceStringToKmString("26.2", "mi")).toBe("42.16");
    expect(distanceStringToMiString("10", "km")).toBe("6.21");
    expect(distanceStringToMiString("5", "km")).toBe("3.11");
  });

  it("stays empty when nothing is entered", () => {
    expect(distanceStringToKmString("", "mi")).toBe("");
    expect(distanceStringToMiString("", "km")).toBe("");
  });

  it("leaves the entered unit as typed", () => {
    expect(distanceStringToKmString("10.", "km")).toBe("10.");
    expect(distanceStringToMiString("13.1", "mi")).toBe("13.1");
  });
});

describe("sanitizeDistanceText", () => {
  it.each([
    ["", ""],
    ["5", "5"],
    ["5.", "5."],
    ["5.5", "5.5"],
    ["5.5.", "5.5"],
    ["5..", "5."],
    [".5", "0.5"],
    ["13.123", "13.12"],
    ["1.999", "1.99"],
    ["5,5", "5.5"],
    [",5", "0.5"],
    ["1a2", "12"],
    ["12345", "1234"],
  ])("%p -> %p", (input, expected) => {
    expect(sanitizeDistanceText(input)).toBe(expected);
  });
});
