import { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { downloadAndroidProjectZip } from '../data/androidProjectFiles';

interface ComplianceItem {
  title: string;
  spec: string;
  fileRef: string;
  detail: string;
}

const PLAY_REQUIREMENTS: ComplianceItem[] = [
  {
    title: 'Android 16 Target API Level & Version Code 2+',
    spec: 'compileSdk 36 · targetSdk 36 · minSdk 24 · versionCode 2',
    fileRef: 'app/build.gradle.kts · libs.versions.toml',
    detail:
      'Meets Google Play Console API 36 enforcement for 2026 submissions and updates using AGP 8.9.1 and versionCode 2 (1.1.0).',
  },
  {
    title: 'Android App Bundle (.aab) & R8 Shrinking',
    spec: 'isMinifyEnabled = true · isShrinkResources = true',
    fileRef: 'app/build.gradle.kts · proguard-rules.pro',
    detail:
      'Configured with language, density, and ABI splits plus R8 code shrinking, resource optimization, and external keystore signing.',
  },
  {
    title: '16 KB Page Size Readiness',
    spec: 'Pure Kotlin + Jetpack Compose · Zero Native JNI Binaries',
    fileRef: 'gradle/libs.versions.toml',
    detail:
      'Uses pure Kotlin and AndroidX libraries without unaligned third-party .so shared libraries, satisfying Play Store 16 KB page-size mandates on 64-bit devices.',
  },
  {
    title: 'Mandatory Edge-to-Edge & Adaptive Layouts',
    spec: 'enableEdgeToEdge() · WindowInsets.safeDrawing · resizeableActivity',
    fileRef: 'MainActivity.kt · HomeScreen.kt · AndroidManifest.xml',
    detail:
      'API 36 removes edge-to-edge opt-out and enforces large-screen resizability; layouts use safeDrawing insets, predictive back, and centered 720dp adaptive containers.',
  },
  {
    title: 'Privacy, Data Safety & Backup Rules',
    spec: 'Zero Permissions · Zero AD_ID · Scoped DataStore Backup',
    fileRef: 'AndroidManifest.xml · data_extraction_rules.xml',
    detail:
      'Runs fully offline with zero sensitive permissions or ad SDKs, qualifying for "No data collected" in Data Safety and "No ads" in App Content.',
  },
  {
    title: 'Adaptive Icons & Store Declarations',
    spec: 'mipmap-anydpi-v26 · IARC Rating · Store Listing Assets',
    fileRef: 'ic_launcher.xml · ic_launcher_foreground.xml',
    detail:
      'Includes adaptive + monochrome icons for Android 8–16 alongside Play Console requirements: 512×512 icon, 1024×500 feature graphic, tablet screenshots, and IARC rating.',
  },
];

export function PlayConsoleChecklist() {
  const [iconError, setIconError] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-emerald-400 font-medium">
            Google Play Console · API 36 Release Readiness
          </p>
          <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-1">
            Publishing Compliance & Store Checklist
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Verified against Google Play Console 2026 requirements inside the exported Kotlin project configuration.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void downloadAndroidProjectZip()}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E1F] text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download Kotlin (.zip)</span>
        </button>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PLAY_REQUIREMENTS.map((item) => (
          <div
            key={item.title}
            className="p-5 rounded-2xl border border-slate-800 bg-[#111B24] space-y-2.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono-tabular text-emerald-400">{item.spec}</p>
                <h3 className="text-base font-semibold text-white mt-1">{item.title}</h3>
              </div>
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
            <p className="text-xs font-mono-tabular text-slate-400 pt-1">
              Configured in {item.fileRef}
            </p>
          </div>
        ))}
      </div>

      {/* Store Listing Icon & Build Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 p-5 rounded-2xl border border-slate-800 bg-[#111B24] flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-700 shrink-0 bg-[#0E3B2B]">
            {!iconError ? (
              <img
                src="/src/assets/images/app_launcher_crest_1797255265169.jpg"
                alt="PitchIQ adaptive launcher icon crest"
                referrerPolicy="no-referrer"
                onError={() => setIconError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-emerald-300 font-display font-bold text-xl">
                PQ
              </div>
            )}
          </div>
          <div>
            <p className="text-xs text-slate-400">Launcher Crest</p>
            <h3 className="text-base font-semibold text-white">Adaptive & Store Icon</h3>
            <p className="text-xs text-slate-400 mt-1">
              Vector adaptive XML included for Android 8–16 plus high-res crest artwork.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 p-5 rounded-2xl border border-slate-800 bg-[#111B24] space-y-3">
          <h3 className="text-base font-semibold text-white">
            Steps to Publish on Google Play Console
          </h3>
          <ol className="space-y-2 text-sm text-slate-300 list-decimal list-inside">
            <li>
              Unzip <span className="font-mono-tabular text-slate-100">pitchiq-football-trivia-kotlin.zip</span>, configure <span className="font-mono-tabular text-slate-100">keystore.properties</span>, and run <span className="font-mono-tabular text-slate-100">./gradlew bundleRelease</span> for <span className="font-mono-tabular text-slate-100">app-release.aab</span> (API 36, versionCode 2).
            </li>
            <li>
              Complete App Content in Play Console: Data Safety (no data collected), Ads declaration (no ads), IARC Content Rating, Target Audience, App Access, and Privacy Policy URL.
            </li>
            <li>
              Upload Store Listing assets (512×512 icon, 1024×500 feature graphic, phone & tablet screenshots) and ship to Closed Testing (12 testers for 14 days on new personal accounts) before Production.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
