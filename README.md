IronBody is a free, offline-capable no-equipment workout app with routines,
isometric holds, timers, step-by-step guidance, and 74 exercises.

## Downloads

- **Android APK:** [IronBody.apk](https://github.com/ppilly8-blip/IronBody/releases/latest/download/IronBody.apk) (built automatically by GitHub after each push; it appears under Releases once a build has finished)
- **IronBody Gym (separate test app):** [IronBody-Gym.apk](https://github.com/ppilly8-blip/IronBody/releases/latest/download/IronBody-Gym.apk) - installs next to the normal app, see "IronBody Gym" below
- **Web app URL (after Pages deployment):** <https://ppilly8-blip.github.io/IronBody/>
- **Latest GitHub release:** <https://github.com/ppilly8-blip/IronBody/releases/latest>

The APK is signed with the included Android debug key for personal installation
and testing. It is not Play Store-signed. GitHub Pages has to be switched on once:
**Settings → Pages → Source: GitHub Actions**.

## Use the web app

The PWA is in `www/` and can be installed from a browser. GitHub Pages publishes
it automatically from `.github/workflows/pages.yml`.

1. Open <https://ppilly8-blip.github.io/IronBody/>
2. On Android Chrome, use the browser menu and choose **Install app**.
3. On iPhone Safari, use **Share** -> **Add to Home Screen**.
4. On desktop Chrome or Edge, use the install icon in the address bar.

After its first visit the app works fully offline: every picture, font and
timer is inside the app and it makes no network requests.

## Timers and progress

- Every exercise opens with a **GET READY** countdown (10 seconds for the first
  one, 5 after that). A timed exercise then goes straight into its hold.
- **AUTO** (the default) is hands-free. After GET READY the app counts the reps
  down by itself at a steady pace, switches sides, legs or directions by itself
  (with a short pause), ends the set, runs the rest and opens the next set or
  exercise. The **PACE** pill on the counting card switches between normal, slow
  and fast. NEXT EXERCISE is optional; tap it twice to move on early.
- **MANUAL** (tap the **AUTO** pill on the card): the countdown ends with GO and
  you do the reps at your own pace, then tap COMPLETE SET. You can also tap
  SKIP COUNTDOWN.
- **Progress** counts only sets you really finish. Opening a routine, pressing
  START or skipping an exercise adds nothing. Each finished set is saved on the
  phone at that moment, and the days, streak, muscle focus and badges are worked
  out from those saved sets.
- Progress stays on the device (nothing is uploaded) and is kept when a newer
  build is installed over the old one. Clearing the app's data or uninstalling it
  erases it, and so does **Reset progress** on the Progress page.

## Install the Android app

1. Download [IronBody.apk](https://github.com/ppilly8-blip/IronBody/releases/latest/download/IronBody.apk).
2. Open it on an Android phone.
3. Allow installation from the browser or Files app if Android requests it. If Play Protect says "unknown developer", choose **Install anyway**.

A newer build installs over the old one and keeps your data, because every build
is signed with the same key and gets a higher version number.

## IronBody Gym

A second app made from the same project, for trying the gym exercises without
touching your real progress:

- 20 gym exercises (dumbbells, barbell, cables, machines, kettlebell, pull-up bar),
  each with step pictures and hands-free AUTO counting, and 5 gym routines
  (a **Gym** tab on Home).
- An **equipment filter** in the exercise library.
- Longer GET READY and rest times that suit weights; every gym routine sets its own.
- Gym badges (Gym Day, Gym Regular, Iron Habit).
- A **weight note** on every exercise that uses weights: "Last time you lifted 20 kg each" with
  − / + buttons for today's weight. It is saved on the phone when a set is counted (AUTO too) and
  also shows in the exercise guide and the routine list. "Reset progress" erases it as well.

It has its own name, amber icon and package id (`app.ironbody.workout.gym`), so
Android installs it **next to** IronBody and the two never share data. It is signed
with the same fixed debug key as the normal app. Download
[IronBody-Gym.apk](https://github.com/ppilly8-blip/IronBody/releases/latest/download/IronBody-Gym.apk)
from the same release page. The Google Play bundle is only for the normal app.

Where it lives: the web app in `www-gym/`, its icon and launch screen in
`android-overlay-gym/`. The `gym` job in `.github/workflows/build-apk.yml` runs
`node scripts/use-variant.js gym` on a fresh copy of the repository, builds the APK
and adds it to the same release. That job starts only after the normal build has been
published; if it ever fails, the normal build and release stay exactly as they are.

To build it on your own computer: on a clean checkout (no `android/` folder) run
`node scripts/use-variant.js gym`, then the normal "Build locally" steps. That command
changes `www/`, `android-overlay/` and `capacitor.config.json` in your working folder;
do not commit those changes.

## Google Play

The build workflow can also produce a signed Android App Bundle
(`IronBody-play.aab`) for Google Play. It is signed with a private upload key
that is never stored in the code. It lives in two repository secrets:

- `ANDROID_KEYSTORE_BASE64` - the upload key file, as base64 text
- `ANDROID_KEYSTORE_PASSWORD` - its password

Add them under **Settings → Secrets and variables → Actions**, then run
**Actions → Build Android APK → Run workflow**. The new release then also holds
`IronBody-play.aab` and `build-report.txt` (what was built and whether each step
worked). Without the secrets the workflow still builds a bundle with a throw-away
key, only to prove that the build works. That bundle is not published.

The same two secrets also sign two APKs for app stores such as the OPPO App Market:
`IronBody-store.apk` and `IronBody-Gym-store.apk`. A store needs an APK signed with
your own private key; the plain `IronBody.apk` / `IronBody-Gym.apk` use a public test
key and must never be uploaded to a store. Without the secrets the store APKs are
still built once with a throw-away key to prove that the build works, and are not
published. `build-report.txt` and `build-report-gym.txt` show whether each step
worked and the SHA-256 fingerprint of the signing key (Google's Android developer
verification asks for it).

Privacy policy: [PRIVACY.md](PRIVACY.md), also served at
<https://ppilly8-blip.github.io/IronBody/privacy.html>. Store listing text and
images are in `store/`.

The APK from GitHub, the app from Google Play and the store APKs are signed with
different keys, so Android will not install one over another. Uninstall the first
before installing the next (progress is stored on the phone and is lost then).

## Project layout

- `www/` - web/PWA application (`www/privacy.html` is the privacy policy page)
- `scripts/prepare-android.js` - generates and prepares the Android project
- `android-overlay/` - app icons and launch-screen resources
- `www-gym/`, `android-overlay-gym/` - the same two things for the IronBody Gym app
- `scripts/use-variant.js` - switches a clean checkout over to the gym app (used by the `gym` build job)
- `keystore/debug.keystore` - fixed debug signing key (APK only)
- `android/` - generated by Capacitor, ignored by Git
- `store/` - Google Play listing text and images
- `PRIVACY.md` - privacy policy
- `.github/workflows/pages.yml` - publishes the web app
- `.github/workflows/build-apk.yml` - builds and publishes the APK and the Play bundle

## Build locally

Requirements:

- Node.js 22 or newer
- JDK 21
- Android SDK with platform 36 and build-tools 36.0.0

```bash
npm ci
npm run android:prepare

# Point JAVA_HOME at JDK 21 and ANDROID_HOME at your Android SDK folder first.
cd android
./gradlew assembleDebug --no-daemon
```

The APK is written to:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## Automatic builds

Pushing to `main` or `master` runs both GitHub Actions workflows.

- `Publish web app` deploys `www/` to GitHub Pages.
- `Build Android APK` creates `IronBody.apk`, uploads it as a workflow artifact,
  and publishes it as a GitHub release asset, together with `build-report.txt`
  and (once the upload-key secrets exist) `IronBody-play.aab`. A second job then adds
  `IronBody-Gym.apk` to the same release.

GitHub Pages must have **Source: GitHub Actions** selected in repository settings.
If `Publish web app` failed before that was switched on, open it under the
**Actions** tab and press **Re-run all jobs**.
