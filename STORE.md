# From this app to the App Store and Google Play

The kit prepares everything. Two things only the owner of the app can do: open the developer accounts and hand over the upload keys.

1. **Accounts.** Apple Developer ($99 a year; a company also needs a D-U-N-S number), Google Play Console ($25 once).
   A NEW personal Google account must run a closed test with 12 testers for 14 days before production; a company account does not.
2. **Publish** the app as «Anyone with the link» (reviewers have no Apiway account) and run
   `node scripts/store-pack.mjs https://<published address>`. It fills `store/` (listing, icon, screenshots, privacy
   answers, review notes) and `fastlane/metadata`. `store/CHECKLIST.md` lists what is still open.
3. **Keys** (give them to the agent as secrets, never in the repo): App Store Connect API key (`APP_STORE_CONNECT_KEY_ID`,
   `APP_STORE_CONNECT_ISSUER_ID`, `APP_STORE_CONNECT_KEY`) and the Google Play service account (`GOOGLE_PLAY_JSON`).
   Push notifications also need a Firebase service account (`FCM_SERVICE_ACCOUNT`), the Firebase app files
   (`google-services.json` into `native/android/app/`, `GoogleService-Info.plist` into `native/ios/App/App/`) and, for iPhone,
   an Apple push key added in Firebase. Without the Firebase files leave the notify button out: the app still builds.
   **Android signing:** create an upload keystore once and add it in Codemagic → Code signing as `upload_key`.
   **First time only, by hand:** create the app in App Store Connect (bundle id = `store.bundleId`) and in Play Console;
   Google takes the very first bundle only through Play Console (upload the `.aab` there once), after that fastlane uploads.
4. **Build and upload.** No Mac needed: connect the repo to Codemagic (`codemagic.yaml`) and start `ios-release` and
   `android-release`. With a Mac: `cd native && npm i && npx cap add ios && npx cap add android && npx cap sync`, build in
   Xcode / Android Studio, then `fastlane ios release` and `fastlane android release`.
5. **Answer the forms** with `store/privacy-labels.md` (Apple App Privacy, Google Data safety) and the age rating in it.
6. **Review notes.** In App Store Connect → App Review Information paste `store/review-notes.md` and attach
   `store/review-demo.webm` (a short video of every screen). Say what the app does in 3–5 sentences; if it uses AI, say
   what the AI does.
7. **Faster review, when there is a reason.** Apple → Contact Us → «Request an expedited app review». Valid reasons: a
   critical bug in the live version, a fix for a security problem, a launch tied to a date or a campaign that is already
   running. Text: «<App> <version> fixes <the bug / is tied to <event> on <date>>. What changed: <one line>. The review
   notes have a video of every screen.» Ask only with a real reason: Apple remembers.
8. **Review.** Apple takes 1–2 days. If it is refused, paste the refusal text to the agent: the skill «Store refusal» finds the cause and fixes the app.
