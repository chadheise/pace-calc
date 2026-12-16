# Quick Pace Calc

This app allows you to quickly determine your proportional race times based on your run distance and time. Simply enter the time and distance you ran then automatically see what a proportional time would be for common race distances like 5km, 10km, 15km, 20km, 13.1 mi, and 26.2 mi. In addition, it will automatically show your min/mi, min/km, mi/hr, and km/hr.

## Getting Started

```
cd PaceCalc
npm install
npm start
```

Scan the QR code with Expo Go, or press `i` for the iOS simulator or `a` for Android.

## Development

Built with Expo, Expo Router and TypeScript.

- `src/app`: the screens (`index.tsx` is the calculator, `settings.tsx` is settings)
- `src/components`: inputs, buttons and result rows
- `src/theme.ts`: light and dark colors
- `src/utils`: pace and distance math

Before committing, run `npm run typecheck` and `npm test`.

## Building for production

See https://docs.expo.dev/build/introduction/

Tips: If testing the compiled app in the iOS simulator make sure to include the '.app' extension when installing the app.
e.g. This will fail:
`xcrun simctl install booted pace-calc`
but this will work:
`xcrun simctl install booted pace-calc.app`

To upload to apple for submission:

- https://docs.expo.dev/build/automating-submissions/
  `eas build -p ios --profile production --auto-submit`

## Building for simulator

- https://docs.expo.dev/build-reference/simulators/

```
cd PaceCalc
eas build -p ios --profile preview
```
