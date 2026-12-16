import { useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  type TextInputInstance,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import DistanceButton from "../components/DistanceButton";
import DistanceInput from "../components/DistanceInput";
import Header from "../components/Header";
import ResultBlock from "../components/ResultBlock";
import SettingsButton from "../components/SettingsButton";
import TimeInput from "../components/TimeInput";
import { useTheme } from "../theme";
import { distanceStringToKm, round, type Unit } from "../utils/DistanceUtils";
import { loadLastRun, type Run, saveLastRun } from "../utils/lastRun";
import {
  formatSecondsAsTime,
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
  const [run, setRun] = useState(loadLastRun);
  const hourRef = useRef<TextInputInstance>(null);

  const time: Time = {
    hr: Number(run.time.hr),
    min: Number(run.time.min),
    sec: Number(run.time.sec),
  };

  const updateRun = (changes: Partial<Run>) => {
    const next = { ...run, ...changes };
    setRun(next);
    saveLastRun(next);
  };

  const km = distanceStringToKm(run.distance, run.unit);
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
              selected={run.distance === distance && run.unit === unit}
              onPress={() => updateRun({ distance, unit })}
            />
          ))}
        </View>
        <DistanceInput
          distance={run.distance}
          unit={run.unit}
          onChange={(distance, unit) => updateRun({ distance, unit })}
          onNext={() => hourRef.current?.focus()}
        />

        <Header title="Time" />
        <TimeInput
          time={run.time}
          onChange={(time) => updateRun({ time })}
          hourRef={hourRef}
        />

        <View style={styles.sectionGap} />
        <Header title="Pace" />
        <View style={styles.results}>
          <ResultBlock
            label="min/mi"
            value={formatSecondsAsTime(perMile)}
            color={colors.pace}
            labelLast
          />
          <ResultBlock
            label="min/km"
            value={formatSecondsAsTime(perKm)}
            color={colors.pace}
            labelLast
          />
          <ResultBlock
            label="mi/hr"
            value={formatSpeed(milesPerHour(time, km))}
            color={colors.pace}
            labelLast
          />
          <ResultBlock
            label="km/hr"
            value={formatSpeed(kmPerHour(time, km))}
            color={colors.pace}
            labelLast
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
  sectionGap: {
    height: 14,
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
