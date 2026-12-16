# PitchIQ Football Trivia — Kotlin + Jetpack Compose Android App

A progressive 5-level football trivia puzzle game built with Kotlin, Jetpack Compose (Material 3), and Jetpack DataStore, configured to satisfy current Google Play Console publishing requirements.

## Google Play Console Compliance Highlights
- **SDK Targets & Versioning**: `compileSdk = 36`, `targetSdk = 36` (Android 16), `minSdk = 24`, `versionCode = 2`, `versionName = "1.1.0"`.
- **Android App Bundle (.aab)**: Configured with language, density, and ABI splits plus R8 shrinking and resource optimization (`isMinifyEnabled = true`, `isShrinkResources = true`).
- **16 KB Memory Page Size Ready**: Pure Kotlin and Jetpack Compose codebase with zero unaligned native `.so` libraries.
- **Mandatory Edge-to-Edge & Adaptive Layouts**: `enableEdgeToEdge()`, `WindowInsets` via Compose `Scaffold`, `resizeableActivity="true"` with `widthIn(max = 720.dp)` tablet/foldable framing, and Android 13+ Predictive Back (`android:enableOnBackInvokedCallback="true"`).
- **Privacy & Data Safety**: Zero dangerous permissions, zero `INTERNET` permission, zero Advertising ID (`AD_ID`), and `dataExtractionRules` / `fullBackupContent` scoped strictly to local DataStore progress.

## Play Console Publishing Checklist
1. **App Signing & Release AAB**: Copy `keystore.properties.example` to `keystore.properties`, configure your upload keystore, and run `./gradlew bundleRelease` to generate `app/build/outputs/bundle/release/app-release.aab`.
2. **Store Listing Assets**: Upload a 512×512 PNG app icon, 1024×500 feature graphic, and phone + 7-inch/10-inch tablet screenshots.
3. **App Content Declarations**: Complete Data Safety (no data collected), Ads declaration (no ads), IARC Content Rating, Target Audience, App Access (no login needed), and Privacy Policy URL.
4. **Release Track**: Upload to Internal/Closed Testing (new personal accounts require 12 opted-in testers for 14 days before Production access).
