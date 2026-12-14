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
    title: 'Android 15 Target API Level',
    spec: 'compileSdk 35 · targetSdk 35 · minSdk 24',
    fileRef: 'app/build.gradle.kts',
    detail:
      'Meets Google Play Console API 35 enforcement for new apps and updates while supporting 97%+ of active Android devices.',
  },
  {
    title: 'Android App Bundle (.aab) & R8 Shrinking',
    spec: 'isMinifyEnabled = true · isShrinkResources = true',
    fileRef: 'app/build.gradle.kts · proguard-rules.pro',
    detail:
      'Configured with language, density, and ABI splits plus R8 code shrinking and resource optimization for compact Play delivery.',
  },
  {
    title: '16 KB Page Size Readiness',
    spec: 'Pure Kotlin + Jetpack Compose · Zero Native JNI Binaries',
    fileRef: 'gradle/libs.versions.toml',
    detail:
      'Uses pure Kotlin and AndroidX libraries without unaligned third-party .so shared libraries, satisfying Android 15 16 KB page-size mandates.',
  },
  {
    title: 'Edge-to-Edge & Predictive Back',
    spec: 'enableEdgeToEdge() · enableOnBackInvokedCallback="true"',
    fileRef: 'MainActivity.kt · AndroidManifest.xml',
    detail:
      'Draws cleanly behind system bars with WindowInsets padding and supports Android 13+ predictive back animations via Compose BackHandler.',
  },
  {
    title: 'Privacy, Data Safety & Backup Rules',
    spec: 'Zero Permissions · Zero AD_ID · Scoped DataStore Backup',
    fileRef: 'AndroidManifest.xml · data_extraction_rules.xml',
    detail:
      'All trivia data runs offline with zero sensitive permissions or tracking SDKs, qualifying for a clean "No data collected" Data Safety form.',
  },
  {
    title: 'Adaptive & Monochrome App Icons',
    spec: 'mipmap-anydpi-v26 · Foreground + Monochrome Vector',
    fileRef: 'ic_launcher.xml · ic_launcher_foreground.xml',
    detail:
      'Provides full adaptive icon layers and Android 13+ Material You themed monochrome support alongside a Play Store 512×512 crest.',
  },
];

export function PlayConsoleChecklist() {
  const [iconError, setIconError] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-emerald-400 font-medium">
            Google Play Console · Release Readiness
          </p>
          <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-1">
            Publishing Compliance & Store Checklist
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Every technical requirement verified directly in the exported Kotlin project configuration.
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
              Vector adaptive XML included for Android 8–15 plus high-res crest artwork.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 p-5 rounded-2xl border border-slate-800 bg-[#111B24] space-y-3">
          <h3 className="text-base font-semibold text-white">
            Steps to Upload Your Signed AAB to Google Play Console
          </h3>
          <ol className="space-y-2 text-sm text-slate-300 list-decimal list-inside">
            <li>
              Unzip <span className="font-mono-tabular text-slate-100">pitchiq-football-trivia-kotlin.zip</span> and open it in Android Studio.
            </li>
            <li>
              Generate an upload keystore via <span className="font-mono-tabular text-slate-100">Build → Generate Signed App Bundle</span> and configure <span className="font-mono-tabular text-slate-100">keystore.properties</span>.
            </li>
            <li>
              Run <span className="font-mono-tabular text-slate-100">./gradlew bundleRelease</span> to produce <span className="font-mono-tabular text-slate-100">app-release.aab</span> and upload it under Internal or Closed Testing.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
