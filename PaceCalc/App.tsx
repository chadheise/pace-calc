import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  View,
} from "react-native";

import DistanceButton from "./src/components/DistanceButton";
import DistanceInput from "./src/components/DistanceInput";
import Header from "./src/components/Header";
import ResultBlock from "./src/components/ResultBlock";
import TimeInput from "./src/components/TimeInput";

import type { Time } from "./src/utils/TimeUtils";

import {
  round,
  distanceStringToKm,
  distanceStringToKmString,
  distanceStringToMiString,
} from "./src/utils/DistanceUtils";
import {
  secondsPerKm,
  secondsPerMile,
  formatSecondsAsTime,
  kmPerHour,
  milesPerHour,
  isValidTime,
} from "./src/utils/TimeUtils";
import { colors } from "./src/utils/styles";

type Unit = "km" | "mi";

const PRESETS: { distance: number; unit: Unit }[] = [
  { distance: 5, unit: "km" },
  { distance: 10, unit: "km" },
  { distance: 15, unit: "km" },
  { distance: 20, unit: "km" },
  { distance: 13.1, unit: "mi" },
  { distance: 26.2, unit: "mi" },
];

export default function App() {
  const [distance, setDistanceState] = useState<{ label: string; unit: Unit }>({
    label: "1",
    unit: "mi",
  });
  const [time, setTimeState] = useState<Time>({
    hr: 0,
    min: 0,
    sec: 0,
  });
  const [distanceInputYPosition, setDistanceInputYPosition] = useState(0);
  const [timeInputYPosition, setTimeInputYPosition] = useState(0);

  const scrollRef = useRef<ScrollViewInstance>(null);

  const topPadding = 40;
  const scrollToDistanceInput = () => {
    scrollRef.current?.scrollTo({
      x: 0,
      y: distanceInputYPosition - topPadding,
    });
  };
  const scrollToTimeInput = () => {
    scrollRef.current?.scrollTo({
      x: 0,
      y: timeInputYPosition - topPadding,
    });
  };

  const setDistance = (distance: string, unit: Unit) => {
    // Max input is 9 characters
    // This cannot be done inside DistanceInput because restricting the character count when inputing in km would artificially restrict the converted amount in miles and vice-versa
    if (distance.length > 9) {
      distance = distance.substring(0, 9);
    }

    setDistanceState({ label: distance, unit });
  };

  const setTime = (time: Time) => {
    if (isValidTime(time)) {
      setTimeState(time);
    }
  };

  const km = distanceStringToKm(distance.label, distance.unit);
  const perKm = secondsPerKm(time, km);
  const perMile = secondsPerMile(time, km);
  const paces = [
    `${formatSecondsAsTime(perMile)} /mi`,
    `${formatSecondsAsTime(perKm)} /km`,
    `${round(milesPerHour(time, km), 2)} mi/hr`,
    `${round(kmPerHour(time, km), 2)} km/hr`,
  ];

  return (
    <ScrollView
      bounces={false}
      keyboardShouldPersistTaps={"handled"}
      ref={scrollRef}
      style={styles.scrollView}
    >
      <StatusBar style="light" />
      <View style={styles.container}>
        <Header title="Distance" />
        <View style={styles.distanceButtonContainer}>
          {PRESETS.map(({ distance, unit }) => (
            <DistanceButton
              key={`${distance}${unit}`}
              distance={distance}
              unit={unit}
              onPress={() => setDistance(distance.toString(), unit)}
            />
          ))}
        </View>

        <View
          onLayout={(event) => {
            setDistanceInputYPosition(event.nativeEvent.layout.y);
          }}
          style={styles.distanceInputContainer}
        >
          <DistanceInput
            distance={distanceStringToMiString(distance.label, distance.unit)}
            unit="mi"
            onChange={(distance: string) => {
              setDistance(distance, "mi");
            }}
            onFocus={scrollToDistanceInput}
          />

          <DistanceInput
            distance={distanceStringToKmString(distance.label, distance.unit)}
            unit="km"
            onChange={(distance: string) => {
              setDistance(distance, "km");
            }}
            onFocus={scrollToDistanceInput}
          />
        </View>

        <Header title="Time" />

        <TimeInput
          time={time}
          onChange={(time) => setTime(time)}
          onFocus={scrollToTimeInput}
          onLayout={(event) => {
            setTimeInputYPosition(event.nativeEvent.layout.y);
          }}
        />

        <Header title="Pace" />

        <View style={styles.splitContainer}>
          {paces.map((text) => (
            <ResultBlock key={text} text={text} color={colors.accent3} />
          ))}
        </View>

        <Header title="Proportional Race Times" />

        <View style={styles.splitContainer}>
          {PRESETS.map(({ distance, unit }) => {
            const pace = unit === "km" ? perKm : perMile;
            return (
              <ResultBlock
                key={`${distance}${unit}`}
                text={`${distance} ${unit}: ${formatSecondsAsTime(pace * distance)}`}
                color={colors.accent4}
              />
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 40,
    paddingLeft: 10,
    paddingRight: 10,
  },
  distanceButtonContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
  distanceInputContainer: {
    width: "100%",
  },
  scrollView: {
    backgroundColor: colors.background,
  },
  splitContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
});
