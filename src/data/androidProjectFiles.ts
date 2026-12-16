import JSZip from 'jszip';

import { GRADLE_WRAPPER_JAR_BASE64 } from './gradleWrapperJarBase64';
import readmeMd from '../../android-project/README.md?raw';
import gradlewSh from '../../android-project/gradlew?raw';
import gradlewBat from '../../android-project/gradlew.bat?raw';
import gradleWrapperProps from '../../android-project/gradle/wrapper/gradle-wrapper.properties?raw';
import settingsGradle from '../../android-project/settings.gradle.kts?raw';
import rootBuildGradle from '../../android-project/build.gradle.kts?raw';
import gradleProperties from '../../android-project/gradle.properties?raw';
import libsVersionsToml from '../../android-project/gradle/libs.versions.toml?raw';
import keystoreExample from '../../android-project/keystore.properties.example?raw';
import appBuildGradle from '../../android-project/app/build.gradle.kts?raw';
import proguardRules from '../../android-project/app/proguard-rules.pro?raw';
import androidManifest from '../../android-project/app/src/main/AndroidManifest.xml?raw';
import stringsXml from '../../android-project/app/src/main/res/values/strings.xml?raw';
import themesXml from '../../android-project/app/src/main/res/values/themes.xml?raw';
import backupRulesXml from '../../android-project/app/src/main/res/xml/backup_rules.xml?raw';
import dataExtractionXml from '../../android-project/app/src/main/res/xml/data_extraction_rules.xml?raw';
import icLauncherXml from '../../android-project/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml?raw';
import icLauncherRoundXml from '../../android-project/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml?raw';
import icLauncherBgXml from '../../android-project/app/src/main/res/drawable/ic_launcher_background.xml?raw';
import icLauncherFgXml from '../../android-project/app/src/main/res/drawable/ic_launcher_foreground.xml?raw';
import mainActivityKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/MainActivity.kt?raw';
import triviaModelsKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/model/TriviaModels.kt?raw';
import triviaRepoKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/data/TriviaRepository.kt?raw';
import progressStoreKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/data/ProgressStore.kt?raw';
import triviaViewModelKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/ui/TriviaViewModel.kt?raw';
import themeKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/ui/theme/Theme.kt?raw';
import homeScreenKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/ui/screens/HomeScreen.kt?raw';
import playScreenKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/ui/screens/PlayScreen.kt?raw';
import resultScreenKt from '../../android-project/app/src/main/java/com/pitchiq/footballtrivia/ui/screens/ResultScreen.kt?raw';
import triviaRepoTestKt from '../../android-project/app/src/test/java/com/pitchiq/footballtrivia/TriviaRepositoryTest.kt?raw';

export interface AndroidSourceFile {
  path: string;
  label: string;
  group: 'Kotlin UI & Logic' | 'Gradle & Signing' | 'Manifest & Play XML';
  content: string;
}

export const ANDROID_PROJECT_FILES: AndroidSourceFile[] = [
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/MainActivity.kt',
    label: 'MainActivity.kt',
    group: 'Kotlin UI & Logic',
    content: mainActivityKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/model/TriviaModels.kt',
    label: 'TriviaModels.kt',
    group: 'Kotlin UI & Logic',
    content: triviaModelsKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/data/TriviaRepository.kt',
    label: 'TriviaRepository.kt',
    group: 'Kotlin UI & Logic',
    content: triviaRepoKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/data/ProgressStore.kt',
    label: 'ProgressStore.kt',
    group: 'Kotlin UI & Logic',
    content: progressStoreKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/ui/TriviaViewModel.kt',
    label: 'TriviaViewModel.kt',
    group: 'Kotlin UI & Logic',
    content: triviaViewModelKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/ui/theme/Theme.kt',
    label: 'Theme.kt',
    group: 'Kotlin UI & Logic',
    content: themeKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/ui/screens/HomeScreen.kt',
    label: 'HomeScreen.kt',
    group: 'Kotlin UI & Logic',
    content: homeScreenKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/ui/screens/PlayScreen.kt',
    label: 'PlayScreen.kt',
    group: 'Kotlin UI & Logic',
    content: playScreenKt,
  },
  {
    path: 'app/src/main/java/com/pitchiq/footballtrivia/ui/screens/ResultScreen.kt',
    label: 'ResultScreen.kt',
    group: 'Kotlin UI & Logic',
    content: resultScreenKt,
  },
  {
    path: 'app/src/test/java/com/pitchiq/footballtrivia/TriviaRepositoryTest.kt',
    label: 'TriviaRepositoryTest.kt',
    group: 'Kotlin UI & Logic',
    content: triviaRepoTestKt,
  },
  {
    path: 'app/build.gradle.kts',
    label: 'app/build.gradle.kts',
    group: 'Gradle & Signing',
    content: appBuildGradle,
  },
  {
    path: 'gradle/libs.versions.toml',
    label: 'libs.versions.toml',
    group: 'Gradle & Signing',
    content: libsVersionsToml,
  },
  {
    path: 'build.gradle.kts',
    label: 'build.gradle.kts',
    group: 'Gradle & Signing',
    content: rootBuildGradle,
  },
  {
    path: 'settings.gradle.kts',
    label: 'settings.gradle.kts',
    group: 'Gradle & Signing',
    content: settingsGradle,
  },
  {
    path: 'gradle.properties',
    label: 'gradle.properties',
    group: 'Gradle & Signing',
    content: gradleProperties,
  },
  {
    path: 'gradle/wrapper/gradle-wrapper.properties',
    label: 'gradle-wrapper.properties',
    group: 'Gradle & Signing',
    content: gradleWrapperProps,
  },
  {
    path: 'gradlew',
    label: 'gradlew',
    group: 'Gradle & Signing',
    content: gradlewSh,
  },
  {
    path: 'gradlew.bat',
    label: 'gradlew.bat',
    group: 'Gradle & Signing',
    content: gradlewBat,
  },
  {
    path: 'app/proguard-rules.pro',
    label: 'proguard-rules.pro',
    group: 'Gradle & Signing',
    content: proguardRules,
  },
  {
    path: 'keystore.properties.example',
    label: 'keystore.properties.example',
    group: 'Gradle & Signing',
    content: keystoreExample,
  },
  {
    path: 'README.md',
    label: 'README.md',
    group: 'Gradle & Signing',
    content: readmeMd,
  },
  {
    path: 'app/src/main/AndroidManifest.xml',
    label: 'AndroidManifest.xml',
    group: 'Manifest & Play XML',
    content: androidManifest,
  },
  {
    path: 'app/src/main/res/xml/data_extraction_rules.xml',
    label: 'data_extraction_rules.xml',
    group: 'Manifest & Play XML',
    content: dataExtractionXml,
  },
  {
    path: 'app/src/main/res/xml/backup_rules.xml',
    label: 'backup_rules.xml',
    group: 'Manifest & Play XML',
    content: backupRulesXml,
  },
  {
    path: 'app/src/main/res/values/strings.xml',
    label: 'strings.xml',
    group: 'Manifest & Play XML',
    content: stringsXml,
  },
  {
    path: 'app/src/main/res/values/themes.xml',
    label: 'themes.xml',
    group: 'Manifest & Play XML',
    content: themesXml,
  },
  {
    path: 'app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    label: 'ic_launcher.xml',
    group: 'Manifest & Play XML',
    content: icLauncherXml,
  },
  {
    path: 'app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml',
    label: 'ic_launcher_round.xml',
    group: 'Manifest & Play XML',
    content: icLauncherRoundXml,
  },
  {
    path: 'app/src/main/res/drawable/ic_launcher_background.xml',
    label: 'ic_launcher_background.xml',
    group: 'Manifest & Play XML',
    content: icLauncherBgXml,
  },
  {
    path: 'app/src/main/res/drawable/ic_launcher_foreground.xml',
    label: 'ic_launcher_foreground.xml',
    group: 'Manifest & Play XML',
    content: icLauncherFgXml,
  },
];

export async function downloadAndroidProjectZip(): Promise<void> {
  const zip = new JSZip();
  const rootFolder = zip.folder('pitchiq-android-kotlin');
  if (!rootFolder) return;

  for (const file of ANDROID_PROJECT_FILES) {
    if (file.path === 'gradlew') {
      rootFolder.file(file.path, file.content, { unixPermissions: '755' });
    } else {
      rootFolder.file(file.path, file.content);
    }
  }

  rootFolder.file('gradle/wrapper/gradle-wrapper.jar', GRADLE_WRAPPER_JAR_BASE64, {
    base64: true,
  });

  const blob = await zip.generateAsync({ type: 'blob', platform: 'UNIX' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pitchiq-football-trivia-kotlin.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
