import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import DistanceButton from "../components/DistanceButton";
import DistanceInput from "../components/DistanceInput";
import Header from "../components/Header";
import ResultBlock from "../components/ResultBlock";
import SettingsButton from "../components/SettingsButton";
import TimeInput from "../components/TimeInput";
import { useTheme } from "../theme";
import {
  distanceStringToKm,
  distanceStringToKmString,
  distanceStringToMiString,
  round,
  type Unit,
} from "../utils/DistanceUtils";
import {
  formatSecondsAsTime,
  isValidTime,
  kmPerHour,
  milesPerHour,
  secondsPerKm,
  secondsPerMile,
  type Time,
} from "../utils/TimeUtils";

const RACES: { distance: string; unit: Unit }[] = [
  { distance: "5", unit: "km" },
  { distance: "10", unit: "km" },
  { distance: "15", unit: "km" },
  { distance: "20", unit: "km" },
  { distance: "13.1", unit: "mi" },
  { distance: "26.2", unit: "mi" },
];

export default function Home() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [entry, setEntry] = useState<{ distance: string; unit: Unit }>({
    distance: "1",
    unit: "mi",
  });
  const [time, setTime] = useState<Time>({ hr: 0, min: 0, sec: 0 });

  const km = distanceStringToKm(entry.distance, entry.unit);
  const perKm = secondsPerKm(time, km);
  const perMile = secondsPerMile(time, km);
  const formatSpeed = (speed: number) =>
    speed > 0 ? round(speed, 2).toString() : "–";

  return (
    <View
      style={[
        styles.screen,
        {
          paddingLeft: insets.left,
          paddingRight: insets.right,
          paddingTop: insets.top,
        },
      ]}
    >
      <ScrollView
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 52 },
        ]}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <Header title="Distance" />
        <View style={styles.presets}>
          {RACES.map(({ distance, unit }) => (
            <DistanceButton
              key={distance}
              label={`${distance} ${unit}`}
              selected={entry.distance === distance && entry.unit === unit}
              onPress={() => setEntry({ distance, unit })}
            />
          ))}
        </View>
        <DistanceInput
          distance={distanceStringToMiString(entry.distance, entry.unit)}
          unit="mi"
          onChange={(distance) => setEntry({ distance, unit: "mi" })}
        />
        <DistanceInput
          distance={distanceStringToKmString(entry.distance, entry.unit)}
          unit="km"
          onChange={(distance) => setEntry({ distance, unit: "km" })}
        />

        <Header title="Time" />
        <TimeInput
          time={time}
          onChange={(next) => isValidTime(next) && setTime(next)}
        />

        <Header title="Pace" />
        <View style={styles.results}>
          <ResultBlock
            label="min/mi"
            value={formatSecondsAsTime(perMile)}
            color={colors.pace}
          />
          <ResultBlock
            label="min/km"
            value={formatSecondsAsTime(perKm)}
            color={colors.pace}
          />
          <ResultBlock
            label="mi/hr"
            value={formatSpeed(milesPerHour(time, km))}
            color={colors.pace}
          />
          <ResultBlock
            label="km/hr"
            value={formatSpeed(kmPerHour(time, km))}
            color={colors.pace}
          />
        </View>

        <Header title="Proportional Race Times" />
        <View style={styles.results}>
          {RACES.map(({ distance, unit }) => (
            <ResultBlock
              key={distance}
              label={`${distance} ${unit}`}
              value={formatSecondsAsTime(
                (unit === "km" ? perKm : perMile) * Number(distance),
              )}
              color={colors.race}
            />
          ))}
        </View>
      </ScrollView>
      <SettingsButton />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  // Keeps the layout phone-sized on tablets, foldables and in landscape.
  content: {
    alignSelf: "center",
    maxWidth: 600,
    paddingHorizontal: 16,
    width: "100%",
  },
  presets: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  results: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
