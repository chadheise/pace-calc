# Getting Pace Calc onto the App Store

Checked on December 20, 2026 against the code and Apple's and Expo's documentation. This covers iOS only.

The app, web pages and screenshots are prepared. Before renewing, publish the website changes, check your Apple account and finalize the listing text. The membership is needed for signing, uploading, TestFlight and review.

## This will be a new app

The published app, **Quick Pace Calc** 1.0.3, used the bundle ID `com.manorllc.paceCalc`. This version uses `dev.nibblybits.pacecalc`, so Apple treats it as a separate app:

- It gets a new listing, with no ratings or reviews from the old one.
- People who have the old app won't receive an update. They need to install the new one.
- The old listing holds the name "Quick Pace Calc", so the new app needs a different one.
- The old listing must be taken off sale separately (Part 2, step 2).

You can't change the bundle ID after uploading a build.

## What is already done

- [x] Type check passes, and so do all 79 tests.
- [x] A Release build for the simulator succeeds with Xcode 27.3. Apple requires Xcode 26 or later.
- [x] The minimum iOS version is 16.4. Apple requires a target of iOS 13 or later.
- [x] The app icon is 1024 × 1024 with no transparency, and has dark and tinted versions.
- [x] The build includes a privacy manifest that declares no tracking and no collected data.
- [x] The app is iPhone-only, so no iPad screenshots are needed.
- [x] `https://nibblybits.dev/pacecalc/` is live and can be the marketing page.
- [x] The version is 2.0.0, build 1.
- [x] `app.json` declares that the app uses no non-exempt encryption, which avoids a question on each upload.
- [x] The Expo packages are up to date, and the project is linked to your existing Expo project.
- [x] The Settings screen links to the privacy policy.
- [x] You have tested the app.

## Part 1: Before you renew

### 1. Check your Apple account

- [x] You can sign in at [developer.apple.com/account](https://developer.apple.com/account).
- [x] The expired membership is **Individual**, so your legal name will be shown as the seller on the App Store. See below to show Nibbly Bits instead.
- [x] The old app is **Quick Pace Calc**, version 1.0.3, with the status "Ready for Distribution".

#### Optional: show Nibbly Bits as the seller

Apple shows the legal name of whoever holds the membership. It doesn't accept trade names or DBAs, so registering "Nibbly Bits" as a DBA isn't enough. You would need to:

1. Form a legal entity with that name, such as Nibbly Bits LLC. The seller name is the entity's legal name.
2. Get a free [D-U-N-S number](https://developer.apple.com/support/D-U-N-S/) for it. Allow up to 5 business days, plus up to 2 more for Apple to receive it.
3. Set up an email address at `nibblybits.dev`. Apple requires a work email on the organization's own domain, so the Gmail address won't do.
4. Renew the individual membership, then [ask Apple to convert it](https://developer.apple.com/help/account/membership/updating-your-account-information/) to an organization. Apple says this has to come after renewal. Ask how it affects your existing app.

Steps 1 to 3 can be done before renewing. You can also launch under your own name and convert later. Either way, Nibbly Bits can still appear in the app, on the website and in the listing's description.

### 2. Publish the website changes

The privacy policy and support page are written in the `nibblybits` repository. Pushing to its `main` branch publishes them.

- [ ] Push the changes, then confirm that both pages open:
  - `https://nibblybits.dev/pacecalc/privacy/`
  - `https://nibblybits.dev/pacecalc/support/`
- [x] The contact address, `nibblybitsdev@gmail.com`, works. To change it later, edit `src/site.ts`.
- [x] The outdated 2019 privacy policy has been deleted.

### 3. Merge the app changes

- [x] Push `modernize-app` and merge it to `master`.

### 4. Check the screenshots

The screenshots are ready in `resources/app-store-screenshots/`. Each folder has a 5 km run in dark and light mode, a marathon in dark mode and an 8 mile run in light mode. None have transparency, and you can upload up to 10 per size.

| Folder      | Size        | Needed for                                                                 |
| ----------- | ----------- | -------------------------------------------------------------------------- |
| `iphone`    | 1206 × 2622 | iPhone with Dynamic Island (medium display), which Apple lists as required |
| `duo-outer` | 1398 × 2034 | iPhone Duo, outer display                                                  |
| `duo-inner` | 2853 × 2007 | iPhone Duo, inner display                                                  |

The iPhone Duo sets are optional for now. From April 2027, Apple requires them for apps built with the iOS 27.1 SDK or later, which includes your Xcode 27.3.

- [x] You have reviewed the screenshots.
- [ ] Choose the order when you upload them. The first ones matter most because they appear in search results.

### 5. Prepare the listing

Drafts to edit:

| Field                       | Limit          | Draft                                                                                                      |
| --------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------- |
| Name                        | 30 characters  | `Pace Calc: Race Times`                                                                                    |
| Subtitle                    | 30 characters  | `Running pace and speed`                                                                                   |
| Keywords                    | 100 bytes      | `run,runner,marathon,half,5k,10k,converter,mile,km,min,split,finish,treadmill,training,jog,predict`        |
| Promotional text (optional) | 170 characters | `Enter a distance and time to see your pace, your speed and matching race times, from 5 km to a marathon.` |
| Category                    |                | Health & Fitness, with Utilities as secondary                                                              |
| Price                       |                | Free                                                                                                       |
| Copyright                   |                | `[year] [your name]`                                                                                       |
| SKU (private, permanent)    |                | `pacecalc-ios-2`                                                                                           |
| Support URL                 |                | `https://nibblybits.dev/pacecalc/support/`                                                                 |
| Marketing URL (optional)    |                | `https://nibblybits.dev/pacecalc/`                                                                         |
| Privacy policy URL          |                | `https://nibblybits.dev/pacecalc/privacy/`                                                                 |

The name must be unique on the App Store, and you can only confirm that it's available after renewing. Several apps already use names like "PaceCalc", so choose one or two backups. The name under the icon can stay "Pace Calc".

Description (4,000 characters maximum):

> Pace Calc answers two questions after a run: how fast was that, and what would it be over another distance?
>
> Type a distance in miles or kilometers, or tap a common race distance. Add your time, and the results appear right away.
>
> • Pace in minutes per mile and minutes per kilometer
> • Speed in miles per hour and kilometers per hour
> • Times at the same pace for 5, 10, 15 and 20 km, a half marathon and a marathon
> • Miles and kilometers converted as you type
> • Light and dark appearance
> • Remembers your last run
>
> No account, no ads and no data collection. Works offline.
>
> Race times assume you hold the same pace for the whole distance.

Notes for the reviewer:

> No account is needed. Tap "5 km", then enter 25 minutes and 30 seconds. The pace and race times appear below. The gear button at the bottom right opens Settings, which has the appearance options and the privacy policy. The app works offline and collects no data.

- [ ] Finalize the text above.
- [ ] Choose the name, email and phone number that Apple should use for review questions.

### 6. Prepare your answers to Apple's questions

- **App privacy:** "No, we do not collect data from this app." Apple doesn't count data that stays on the device.
- **Age rating:** answer "No" or "None" throughout, provided that's still accurate. Expect 4+.
- **Third-party content:** No.
- **EU trader status:** you must declare whether you are a trader under the EU Digital Services Act. A free hobby app is often non-trader, but the decision is yours. Apple publishes a trader's contact details on EU listings.

## Part 2: After you renew

### 1. Renew and restore the account

- [ ] Before paying, recheck Apple's [upcoming requirements](https://developer.apple.com/news/upcoming-requirements/) and [screenshot sizes](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/). If months have passed, update Expo and Xcode as well.
- [ ] Renew with the **same Apple account** at [developer.apple.com/account](https://developer.apple.com/account). It costs US$99 a year in the United States.
- [ ] In App Store Connect, open Business. Accept any pending agreements and complete the EU trader declaration.
- [ ] Wait until the "membership expired" messages are gone. Some developers report that this takes days. If it's still stuck, contact Apple Developer Support.

### 2. Deal with the old listing

Apple says free apps return to the store within 24 hours of a late renewal, and Quick Pace Calc is still "Ready for Distribution", so expect it to reappear.

- [ ] If you don't want both apps listed, open Quick Pace Calc in App Store Connect and remove it from sale under Pricing and Availability.
- [ ] Don't use **Remove App** to free up its name. You would give up the name, and someone else could take it.

### 3. Create the app

- [ ] In Certificates, Identifiers & Profiles, register `dev.nibblybits.pacecalc` with no extra capabilities. If Apple says it's unavailable, check whether it's already registered to your team or to another Apple account you used for testing.
- [ ] In App Store Connect, go to Apps > + > New App. Choose iOS, then enter your name, language, bundle ID and SKU.
- [ ] Copy the numeric **Apple ID** from the App Information page into `eas.json`:

  ```json
  "submit": {
    "production": {
      "ios": { "ascAppId": "1234567890" }
    }
  }
  ```

### 4. Build and upload

- [ ] From `PaceCalc`, run:

  ```
  eas build --platform ios --profile production
  eas submit --platform ios --profile production
  ```

  Sign in with your Apple account when asked, and let EAS create the certificate and profile. The old ones have probably expired.

- [ ] Wait for the build to finish processing, usually 10 to 15 minutes. Check your email for warnings from Apple.
- [ ] If you need to upload again, raise `ios.buildNumber` first. Each upload of a version needs a new number.

`eas submit` only uploads the build. It doesn't send the app for review. You can also upload without EAS by using Product > Archive in Xcode.

### 5. Test with TestFlight

- [ ] Add yourself as an internal tester, install the build from TestFlight and check it on your iPhone, including airplane mode, large text and the links in Settings. Try it on an iPad if you can, since iPhone apps also run there and Apple may review it on one. This is the exact build that Apple will review.

### 6. Complete the listing and submit

- [ ] Enter the listing text, URLs, screenshots, category, copyright and review contact.
- [ ] Complete App Privacy and publish the answers.
- [ ] Complete the age rating questions, price and country availability.
- [ ] Select the uploaded build.
- [ ] Choose **Manually release this version** to control the launch date.
- [ ] Open the support and privacy links in a private browser window to confirm they work.
- [ ] Click **Add for Review**, then **Submit for Review**.

### 7. After review

- [ ] **If approved:** release it, install it from the store, and replace "Coming soon" on nibblybits.dev with the App Store link.
- [ ] **If rejected:** read the message in App Store Connect. You can reply there, and listing problems can often be fixed without a new build.
- [ ] Turn on automatic membership renewal. If the membership lapses again, the app will be removed from the store again.

The likeliest objection is guideline 4.2, minimum functionality, because the app is small and there are many pace calculators. If Apple raises it, point to offline use, live unit conversion, the race comparisons and the accessibility support.

## Sources

- Apple: [membership renewal](https://developer.apple.com/support/renewal/), [upcoming requirements](https://developer.apple.com/news/upcoming-requirements/), [review guidelines](https://developer.apple.com/app-store/review/guidelines/), [app privacy](https://developer.apple.com/app-store/app-privacy-details/)
- App Store Connect: [screenshots](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/), [app information](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/), [version information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/), [removing an app](https://developer.apple.com/help/app-store-connect/create-an-app-record/remove-an-app/), [EU trader status](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/)
- Expo: [submitting to the App Store](https://docs.expo.dev/submit/ios/), [app versions](https://docs.expo.dev/build-reference/app-versions/), [app config](https://docs.expo.dev/versions/latest/config/app/)
