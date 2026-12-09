# Nūr for Android and iPhone

This folder wraps the web game (the folder above) into real Android and iOS apps with [Capacitor](https://capacitorjs.com) 9.
The apps carry every puzzle inside them, so they open and play without internet. Accounts and feedback still use Supabase online, exactly like the website.

## Get the Android app without installing anything
1. Open the repository's **Actions** tab on GitHub, then the latest **Mobile app** run.
2. Under **Artifacts**, download **nur-android-debug-apk** and unzip it.
3. Send `app-debug.apk` to an Android phone and open it. Android asks to allow installs from that app once.

This test APK is for you and your testers. The Play Store needs a signed release build (see below).

## Build on your own computer
You need Node.js 24 or newer. For Android, also Android Studio. For iOS, a Mac with Xcode.
```
cd mobile
npm install
npm run android   # copies the game in, syncs, opens Android Studio
npm run ios       # same for Xcode (Mac only)
```
After you change the game, run `npm run sync` (or push: the GitHub workflow rebuilds the APK).

## Files
- `copy-web.mjs`: copies the game's files into `www/` (the service worker `sw.js` is left out; the app doesn't need it).
- `capacitor.config.json`: app id `io.github.aboubakrjeb.nur`, name, colours. The app id can't change once the app is in a store.
- `assets/`: the source icon and splash pictures. Regenerate the native ones with `npx capacitor-assets generate --android --ios`.
- `android/`, `ios/`: the native projects. `.github/workflows/mobile.yml` builds both on every push.
