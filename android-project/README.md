# PitchIQ Football Trivia — Kotlin + Jetpack Compose Android App

A progressive 5-level football trivia puzzle game built with Kotlin, Jetpack Compose (Material 3), and Jetpack DataStore, configured to satisfy current Google Play Console publishing requirements.

## Google Play Console Compliance Highlights
- **SDK Targets**: `compileSdk = 35`, `targetSdk = 35` (Android 15), `minSdk = 24`.
- **Android App Bundle (.aab)**: Configured with language, density, and ABI splits plus R8 shrinking and resource optimization (`isMinifyEnabled = true`, `isShrinkResources = true`).
- **16 KB Memory Page Size Ready**: Pure Kotlin and Jetpack Compose codebase with zero unaligned native `.so` libraries.
- **Modern System Integration**: `enableEdgeToEdge()`, Android 13+ Predictive Back (`android:enableOnBackInvokedCallback="true"`), and adaptive + monochrome launcher icons.
- **Privacy & Data Safety**: Zero dangerous permissions, zero `INTERNET` permission, zero Advertising ID (`AD_ID`), and `dataExtractionRules` / `fullBackupContent` scoped strictly to local DataStore progress.

## Build a Signed Release App Bundle (.aab)
1. Open the `android-project` folder in **Android Studio Ladybug (or newer)**.
2. Copy `keystore.properties.example` to `keystore.properties` and point it to your Play upload keystore.
3. Run Gradle Wrapper sync and build the release bundle:
   ```bash
   ./gradlew bundleRelease
   ```
4. Upload `app/build/outputs/bundle/release/app-release.aab` to the Google Play Console.
