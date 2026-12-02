"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "../../context/ThemeContext";
import { DEFAULT_WALLPAPER, useWallpaper } from "../../context/WallpaperContext";
import { Check, Monitor, Moon, Smartphone, Sun, Terminal } from "lucide-react";
import { accentOptions, appearanceOptions, textSizeOptions } from "../../config/preferences";
import { Slider } from "../ui/slider";
import WallpaperChooser from "./WallpaperChooser";
import { apps } from "../../config/apps";
import packageJson from "../../../package.json";

const Settings = () => {
  const {
    appearance, updateAppearance, accent, updateAccent, textSize, updateTextSize,
    brightness, updateBrightness,
    resetPreferences, storageError, preferencesLoaded,
  } = useTheme();
  const { wallpaper, type, loading: wallpaperLoading, setWallpaper } = useWallpaper();
  const [choosingWallpaper, setChoosingWallpaper] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState("");
  const [message, setMessage] = useState("");
  const resetDialog = useRef<HTMLDialogElement>(null);
  const buildDate =
    process.env.NEXT_PUBLIC_BUILD_DATE ?? new Date().toISOString().slice(0, 10);
  const reset = async () => {
    if (resetting) return;
    setResetting(true);
    setResetError("");
    if (await setWallpaper(DEFAULT_WALLPAPER)) {
      resetPreferences();
      setChoosingWallpaper(false);
      setMessage("Preferences restored to defaults.");
      resetDialog.current?.close();
    } else {
      setResetError("Preferences could not be reset. Please try again.");
    }
    setResetting(false);
  };

  return (
    <div className="text-black dark:text-white">
      {/* Header Profile / Device Info */}
      <div className="mb-6 bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-sm border border-black/5 dark:border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-os-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 flex flex-col items-center mb-6">
          <div className="w-20 h-20 bg-gray-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-3 shadow-inner">
            <Smartphone
              size={32}
              className="text-gray-400 dark:text-gray-500"
            />
          </div>
          <h1 className="text-xl font-bold">Phone OS</h1>
          <p className="text-xs text-black/40 dark:text-white/40 font-mono uppercase tracking-widest">
            v{packageJson.version}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <div className="bg-gray-50 dark:bg-zinc-800/50 p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-1 border border-black/5 dark:border-white/5">
            <span className="text-[10px] uppercase text-black/40 dark:text-white/40 font-bold tracking-wider">
              Build
            </span>
            <span className="text-xs font-semibold font-mono">{buildDate}</span>
          </div>
          <div className="bg-gray-50 dark:bg-zinc-800/50 p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-1 border border-black/5 dark:border-white/5">
            <span className="text-[10px] uppercase text-black/40 dark:text-white/40 font-bold tracking-wider">
              Total Apps
            </span>
            <span className="text-xs font-semibold font-mono">
              {apps.length} Installed
            </span>
          </div>
        </div>

        <div className="mt-3 bg-gray-50 dark:bg-zinc-800/50 p-4 rounded-2xl border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <Terminal size={14} className="text-black/40 dark:text-white/40" />
            <span className="text-[10px] uppercase text-black/40 dark:text-white/40 font-bold tracking-wider">
              Tech Stack
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Next.js", "React", "TypeScript", "Tailwind"].map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-1 bg-white dark:bg-white/10 rounded-md shadow-sm border border-black/5 dark:border-white/5 font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {storageError ? <p role="alert" className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">Your browser could not save display preferences. Changes apply for this visit.</p> : null}

      <fieldset disabled={!preferencesLoaded || resetting} className="space-y-4 disabled:opacity-60">
        <legend className="sr-only">Display preferences</legend>
        <section className="rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-zinc-900" aria-labelledby="appearance-heading">
          <h3 id="appearance-heading" className="font-semibold">Appearance</h3>
          <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Appearance">
            {appearanceOptions.map((option) => {
              const Icon = option.value === "light" ? Sun : option.value === "dark" ? Moon : Monitor;
              return (
                <button key={option.value} type="button" aria-pressed={appearance === option.value} onClick={() => updateAppearance(option.value)} className={`flex min-w-0 flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-os-accent ${appearance === option.value ? "border-os-accent bg-os-accent/10 text-os-accent" : "border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"}`}>
                  <Icon size={22} aria-hidden="true" />{option.label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-black/60 dark:text-white/60">System follows your device’s light or dark appearance automatically.</p>
        </section>

        <section className="rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-zinc-900" aria-labelledby="brightness-heading">
          <div className="flex items-center justify-between gap-3">
            <h3 id="brightness-heading" className="font-semibold">Brightness</h3>
            <span className="text-sm tabular-nums text-black/60 dark:text-white/60">{brightness}%</span>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <Sun size={18} aria-hidden="true" className="shrink-0 text-black/50 dark:text-white/50" />
            <Slider
              aria-label="Brightness"
              value={[brightness]}
              onValueChange={(value) => updateBrightness(value[0])}
              min={20}
              max={100}
              step={1}
              disabled={!preferencesLoaded || resetting}
              className="min-h-8 flex-1"
            />
            <Sun size={24} aria-hidden="true" className="shrink-0 text-black/50 dark:text-white/50" />
          </div>
        </section>

        <section className="rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-zinc-900" aria-labelledby="accent-heading">
          <h3 id="accent-heading" className="font-semibold">Accent color</h3>
          <p className="mt-1 text-sm text-black/60 dark:text-white/60">Used for highlights, buttons, and selected controls.</p>
          <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label="Accent color">
            {accentOptions.map((option) => (
              <button key={option.value} type="button" aria-label={option.label} title={option.label} aria-pressed={accent === option.value} onClick={() => updateAccent(option.value)} style={{ backgroundColor: `rgb(${option.rgb})` }} className={`flex h-11 w-11 items-center justify-center rounded-full text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-os-accent ${accent === option.value ? "ring-2 ring-os-accent ring-offset-2 dark:ring-offset-zinc-900" : ""}`}>
                {accent === option.value ? <Check size={20} aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-black/60 dark:text-white/60">{accentOptions.find((option) => option.value === accent)?.label} selected</p>
        </section>

        <section className="rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-zinc-900" aria-labelledby="text-size-heading">
          <h3 id="text-size-heading" className="font-semibold">Text size</h3>
          <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Text size">
            {textSizeOptions.map((option) => (
              <button key={option.value} type="button" aria-pressed={textSize === option.value} onClick={() => updateTextSize(option.value)} className={`min-w-0 rounded-xl border px-1 py-3 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-os-accent ${textSize === option.value ? "border-os-accent bg-os-accent/10 text-os-accent" : "border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"}`}>{option.label}</button>
            ))}
          </div>
          <p className="mt-3 rounded-xl bg-black/5 p-3 text-sm leading-relaxed dark:bg-white/5">A little more room to read. Text size updates across the portfolio.</p>
        </section>
      </fieldset>

      <section className="mt-4 rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-zinc-900" aria-labelledby="wallpaper-heading">
        <h3 id="wallpaper-heading" className="font-semibold">Wallpaper</h3>
        <p className="mt-1 text-sm text-black/60 dark:text-white/60">Your home and lock screen background.</p>
        <div className="relative mt-3 h-52 overflow-hidden rounded-2xl bg-black" aria-label="Current wallpaper preview">
          {type === "video" ? <video src={wallpaper} autoPlay loop muted playsInline className="h-full w-full object-cover" /> : <Image src={wallpaper} alt="Current wallpaper" fill sizes="(max-width: 640px) 90vw, 600px" unoptimized className="object-cover" />}
          <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 text-white">
            <Smartphone size={28} /><span className="mt-2 text-sm font-medium">Current wallpaper</span>
          </div>
        </div>
        <button type="button" disabled={wallpaperLoading || resetting || choosingWallpaper} aria-expanded={choosingWallpaper} aria-controls="wallpaper-chooser" onClick={() => { setChoosingWallpaper(true); setMessage(""); }} className="mt-3 w-full rounded-xl bg-os-accent/10 px-4 py-3 text-sm font-semibold text-os-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-os-accent disabled:opacity-50">{choosingWallpaper ? "Gallery open" : "Choose from Gallery"}</button>
        <div id="wallpaper-chooser">{choosingWallpaper ? <WallpaperChooser onDone={() => { setChoosingWallpaper(false); setMessage("Wallpaper updated."); }} onCancel={() => setChoosingWallpaper(false)} /> : null}</div>
      </section>

      <section className="mt-4 rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-zinc-900" aria-labelledby="reset-heading">
        <h3 id="reset-heading" className="font-semibold">Reset preferences</h3>
        <p className="mt-1 text-sm text-black/60 dark:text-white/60">Restore the default appearance, wallpaper, accent color, text size, and brightness.</p>
        <button type="button" disabled={!preferencesLoaded || wallpaperLoading || choosingWallpaper || resetting} onClick={() => { setResetError(""); setMessage(""); resetDialog.current?.showModal(); }} className="mt-3 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-600 dark:text-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 disabled:opacity-50">Reset preferences</button>
      </section>
      <p role="status" className="mt-3 text-sm text-black/60 dark:text-white/60">{message}</p>

      <dialog ref={resetDialog} aria-labelledby="reset-dialog-title" aria-describedby="reset-dialog-description" onCancel={(event) => { if (resetting) event.preventDefault(); }} className="w-[calc(100%-2rem)] max-w-sm rounded-3xl border border-black/10 bg-white p-6 text-black shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900 dark:text-white">
        <h3 id="reset-dialog-title" className="text-xl font-semibold">Reset preferences?</h3>
        <p id="reset-dialog-description" className="mt-2 text-sm leading-relaxed text-black/60 dark:text-white/60">This restores System appearance, the default wallpaper, Blue accent, Default text size, and 70% brightness. Your Gallery media and app data will be kept.</p>
        {resetError ? <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{resetError}</p> : null}
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="button" autoFocus disabled={resetting} onClick={() => resetDialog.current?.close()} className="rounded-xl bg-black/5 px-4 py-3 text-sm font-medium dark:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-os-accent disabled:opacity-50">Cancel</button>
          <button type="button" disabled={resetting} onClick={reset} className="rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:opacity-50">{resetting ? "Resetting…" : "Reset"}</button>
        </div>
      </dialog>
    </div>
  );
};

export default Settings;
