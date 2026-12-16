import { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import {
  ANDROID_PROJECT_FILES,
  AndroidSourceFile,
  downloadAndroidProjectZip,
} from '../data/androidProjectFiles';

const GROUPS: AndroidSourceFile['group'][] = [
  'Kotlin UI & Logic',
  'Gradle & Signing',
  'Manifest & Play XML',
];

export function KotlinExplorer() {
  const [activeFile, setActiveFile] = useState<AndroidSourceFile>(ANDROID_PROJECT_FILES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked by browser policy
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-emerald-400 font-medium">
            Kotlin 2.1.0 · Jetpack Compose Material 3 · API 36 · versionCode 2
          </p>
          <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-1">
            Android Studio Project Source
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Complete multi-module Gradle project ready to open in Android Studio and build into a signed Google Play App Bundle.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void downloadAndroidProjectZip()}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E1F] text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download Project (.zip)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-800 rounded-2xl overflow-hidden bg-[#111B24]">
        {/* File Tree */}
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#0D151D] p-4 space-y-5 max-h-[580px] overflow-y-auto">
          {GROUPS.map((group) => {
            const files = ANDROID_PROJECT_FILES.filter((f) => f.group === group);
            return (
              <div key={group} className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-400 px-2">{group}</p>
                <div className="space-y-0.5">
                  {files.map((file) => {
                    const selected = file.path === activeFile.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => setActiveFile(file)}
                        className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-mono-tabular flex items-center gap-2 transition-colors ${
                          selected
                            ? 'bg-emerald-500/15 text-emerald-300 font-medium'
                            : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                        }`}
                      >
                        <FileCode2 className="w-3.5 h-3.5 shrink-0 opacity-75" />
                        <span className="truncate">{file.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </aside>

        {/* Source Viewer */}
        <div className="lg:col-span-8 flex flex-col min-w-0">
          <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-800 bg-[#0F1922]">
            <span className="text-xs font-mono-tabular text-slate-300 truncate">
              {activeFile.path}
            </span>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-800 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy File</span>
                </>
              )}
            </button>
          </div>

          <pre className="p-4 text-xs leading-relaxed font-mono-tabular text-slate-200 overflow-auto max-h-[530px] bg-[#0B1218]">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
