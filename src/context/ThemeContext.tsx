"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  accentOptions,
  appearanceOptions,
  DEFAULT_BRIGHTNESS,
  textSizeOptions,
  type Accent,
  type Appearance,
  type TextSize,
} from "../config/preferences";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  appearance: Appearance;
  updateAppearance: (value: Appearance) => void;
  accent: Accent;
  updateAccent: (value: Accent) => void;
  textSize: TextSize;
  updateTextSize: (value: TextSize) => void;
  resetPreferences: () => void;
  storageError: boolean;
  preferencesLoaded: boolean;
  toggleTheme: () => void;
  brightness: number;
  updateBrightness: (value: number) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [appearance, updateAppearance] = useState<Appearance>("system");
  const [systemTheme, setSystemTheme] = useState<Theme>("light");
  const [accent, updateAccent] = useState<Accent>("blue");
  const [textSize, updateTextSize] = useState<TextSize>("default");
  const [brightness, setBrightness] = useState(DEFAULT_BRIGHTNESS);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const theme = appearance === "system" ? systemTheme : appearance;

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => setSystemTheme(media.matches ? "dark" : "light");
    syncSystemTheme();
    media.addEventListener("change", syncSystemTheme);
    try {
      const savedTheme = localStorage.getItem("theme");
      const savedAccent = localStorage.getItem("os-portfolio.accent");
      const savedTextSize = localStorage.getItem("os-portfolio.text-size");
      const savedBrightness = localStorage.getItem("brightness");
      const validTheme = appearanceOptions.find((option) => option.value === savedTheme);
      const validAccent = accentOptions.find((option) => option.value === savedAccent);
      const validTextSize = textSizeOptions.find((option) => option.value === savedTextSize);
      if (validTheme) updateAppearance(validTheme.value);
      if (validAccent) updateAccent(validAccent.value);
      if (validTextSize) updateTextSize(validTextSize.value);
      if (savedBrightness !== null && savedBrightness.trim() !== "") {
        const value = Number(savedBrightness);
        if (Number.isFinite(value)) setBrightness(Math.min(100, Math.max(20, value)));
      }
    } catch {
      setStorageError(true);
    }
    setPreferencesLoaded(true);
    return () => media.removeEventListener("change", syncSystemTheme);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme, preferencesLoaded]);

  useEffect(() => {
    if (!preferencesLoaded) return;
    const root = document.documentElement;
    root.style.setProperty("--os-accent", accentOptions.find((option) => option.value === accent)!.rgb);
    root.style.fontSize = textSizeOptions.find((option) => option.value === textSize)!.scale;
    root.style.filter = `brightness(${brightness / 100})`;
  }, [accent, textSize, brightness, preferencesLoaded]);

  useEffect(() => {
    if (!preferencesLoaded) return;
    try {
      localStorage.setItem("theme", appearance);
      localStorage.setItem("os-portfolio.accent", accent);
      localStorage.setItem("os-portfolio.text-size", textSize);
      localStorage.setItem("brightness", String(brightness));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [appearance, accent, textSize, brightness, preferencesLoaded]);

  const updateBrightness = (value: number) => {
    if (Number.isFinite(value)) setBrightness(Math.min(100, Math.max(20, value)));
  };

  const toggleTheme = () => {
    updateAppearance(theme === "light" ? "dark" : "light");
  };

  const resetPreferences = () => {
    updateAppearance("system");
    updateAccent("blue");
    updateTextSize("default");
    setBrightness(DEFAULT_BRIGHTNESS);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme, toggleTheme, appearance, updateAppearance, accent, updateAccent,
        textSize, updateTextSize, brightness, updateBrightness,
        resetPreferences, storageError, preferencesLoaded,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
