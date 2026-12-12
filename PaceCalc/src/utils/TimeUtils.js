/*
 * @flow strict
 */

import { kmToMiles } from "./DistanceUtils";

export type Time = {
  hr: number,
  min: number,
  sec: number,
};

export function isValidTime(time: Time): boolean {
  return (
    0 <= time.hr &&
    time.hr < 100 &&
    0 <= time.min &&
    time.min < 60 &&
    0 <= time.sec &&
    time.sec < 60
  );
}

export function secondsPerKm(time: Time, distanceInKm: number): number {
  const totalSeconds = timeToSeconds(time);
  return distanceInKm > 0 ? totalSeconds / distanceInKm : 0;
}

export function secondsPerMile(time: Time, distanceInKm: number): number {
  const totalSeconds = timeToSeconds(time);
  return distanceInKm > 0 ? totalSeconds / kmToMiles(distanceInKm) : 0;
}

export function kmPerHour(time: Time, distanceInKm: number): number {
  const totalSeconds = timeToSeconds(time);
  const hours = (totalSeconds * 1.0) / (60 * 60);
  return hours > 0 ? distanceInKm / hours : 0;
}

export function milesPerHour(time: Time, distanceInKm: number): number {
  const totalSeconds = timeToSeconds(time);
  const hours = (totalSeconds * 1.0) / (60 * 60);
  return hours > 0 ? kmToMiles(distanceInKm) / hours : 0;
}

function timeToSeconds(time: Time): number {
  return (time.hr * 60 + time.min) * 60 + time.sec;
}

export function formatSecondsAsTime(seconds: number): string {
  // Round to whole seconds before splitting into components so that values
  // like 419.9999 (from floating point unit conversions) display as 7:00
  // instead of 6:60.
  const totalSeconds = Math.round(seconds);
  // No time or distance entered yet: show a placeholder instead of "0 sec".
  if (!(totalSeconds > 0)) {
    return "–";
  }
  const hours = secondsToHours(totalSeconds);
  const secondsRemaining = totalSeconds - hours * 60 * 60;
  const minutes = secondsToMinutes(secondsRemaining);
  const secs = secondsRemaining - minutes * 60;
  return formatTime(secs, minutes, hours);
}

function secondsToHours(seconds: number): number {
  return Math.trunc(seconds / (60 * 60));
}

function secondsToMinutes(seconds: number): number {
  return Math.trunc(seconds / 60);
}

function formatTime(sec: ?number, min: ?number, hr: ?number): string {
  if (hr) {
    if (min < 10) {
      min = "0" + min.toString();
    }
    if (sec < 10) {
      sec = "0" + sec;
    }
    return hr + ":" + min + ":" + sec;
  } else if (min) {
    if (sec < 10) {
      sec = "0" + sec;
    }
    return min + ":" + sec;
  }

  return sec + " sec";
}
