export type Unit = "km" | "mi";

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

export function distanceStringToKm(distance: string, unit: Unit): number {
  // Convert from the raw input rather than the 2-decimal display string so
  // pace calculations aren't skewed by rounding (e.g. 1 mi -> 1.61 km).
  const value = Number(distance);
  return unit === "km" ? value : milesToKm(value);
}

export function distanceStringToKmString(distance: string, unit: Unit): string {
  if (unit === "km" || distance === "") {
    return distance;
  }
  return round(milesToKm(Number(distance)), 2).toString();
}

export function distanceStringToMiString(distance: string, unit: Unit): string {
  if (unit === "mi" || distance === "") {
    return distance;
  }
  return round(kmToMiles(Number(distance)), 2).toString();
}

/** Cleans up typed text to at most 4 whole digits and 2 decimal places. */
export function sanitizeDistanceText(text: string): string {
  const cleaned = text
    // Many regions' keyboards type a comma as the decimal separator.
    .replace(/,/g, ".")
    .replace(/[^\d.]/g, "")
    .replace(/^\./, "0.");
  return cleaned.match(/^\d{0,4}(\.\d{0,2})?/)?.[0] ?? "";
}
