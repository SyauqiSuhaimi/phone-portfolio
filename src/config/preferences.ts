export const appearanceOptions = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

export const accentOptions = [
  { value: "blue", label: "Blue", rgb: "10 132 255" },
  { value: "purple", label: "Purple", rgb: "124 58 237" },
  { value: "rose", label: "Rose", rgb: "190 18 60" },
  { value: "teal", label: "Teal", rgb: "15 118 110" },
  { value: "amber", label: "Amber", rgb: "180 83 9" },
] as const;

export const textSizeOptions = [
  { value: "small", label: "Small", scale: "87.5%" },
  { value: "default", label: "Default", scale: "100%" },
  { value: "large", label: "Large", scale: "112.5%" },
] as const;

export type Appearance = (typeof appearanceOptions)[number]["value"];
export type Accent = (typeof accentOptions)[number]["value"];
export type TextSize = (typeof textSizeOptions)[number]["value"];
export const DEFAULT_BRIGHTNESS = 70;
