/*
 * @flow strict
 */
const KM_PER_MILE = 1.609344;

export function kmToMiles(distanceInKm: number): number {
  return distanceInKm / KM_PER_MILE;
}

export function milesToKm(distanceInMiles: number): number {
  return distanceInMiles * KM_PER_MILE;
}

export function round(value: number, decimalPlaces: number) {
  return (
    Math.round(value * Math.pow(10, decimalPlaces)) /
    Math.pow(10, decimalPlaces)
  );
}

export function distanceStringToKm(
  distance: string,
  unit: "km" | "mi"
): number {
  // Convert from the raw input rather than the 2-decimal display string so
  // pace calculations aren't skewed by rounding (e.g. 1 mi -> 1.61 km).
  const value = Number(distance);
  return unit === "km" ? value : milesToKm(value);
}

export function distanceStringToKmString(
  distance: string,
  unit: "km" | "mi"
): string {
  if (unit === "km") {
    return distance;
  }
  return round(milesToKm(Number(distance)), 2).toString();
}

export function distanceStringToMiString(
  distance: string,
  unit: "km" | "mi"
): string {
  if (unit === "mi") {
    return distance;
  }
  return round(kmToMiles(Number(distance)), 2).toString();
}

export function sanitizeDistanceText(text: string): string {
  // Trim duplicate trailing decimals
  const prefix = text.substring(0, text.length - 1);
  if (prefix.includes(".") && text[text.length - 1] === ".") {
    text = text.substring(0, text.length - 1);
  }

  // If it starts with decminal, prefix with 0
  if (text[0] === ".") {
    text = "0" + text;
  }

  // Only allow 2 decimal places as input
  const decimalIndex = text.indexOf(".");
  const hasDecimal = decimalIndex != -1;
  text = hasDecimal ? text.substring(0, decimalIndex + 3) : text;

  return text;
}
