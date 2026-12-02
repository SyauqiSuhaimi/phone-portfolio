"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Play } from "lucide-react";
import { DEFAULT_WALLPAPER, useWallpaper } from "../../context/WallpaperContext";
import { getGalleryItems, initDB } from "../../lib/db";

type WallpaperOption = {
  id: number;
  label: string;
  url: string;
  source: Blob | string;
  type: "image" | "video";
};

export default function WallpaperChooser({ onDone, onCancel }: {
  onDone: () => void;
  onCancel: () => void;
}) {
  const { setWallpaper } = useWallpaper();
  const [items, setItems] = useState<WallpaperOption[]>([]);
  const [selected, setSelected] = useState<WallpaperOption | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const urls: string[] = [];
    const load = async () => {
      try {
        await initDB();
        const media = await getGalleryItems();
        if (cancelled) return;
        setItems(media.reverse().map((item, index) => {
          const url = URL.createObjectURL(item.blob);
          urls.push(url);
          return {
            id: item.id!, label: `${item.type === "video" ? "Video" : "Photo"} ${index + 1}`,
            url, source: item.blob, type: item.type,
          };
        }));
      } catch {
        if (!cancelled) setError("Gallery could not be loaded. Close and try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const options: WallpaperOption[] = [
    { id: -1, label: "Default wallpaper", url: DEFAULT_WALLPAPER, source: DEFAULT_WALLPAPER, type: "image" },
    ...items,
  ];

  const apply = async () => {
    if (!selected || saving) return;
    setSaving(true);
    setError("");
    if (await setWallpaper(selected.source)) {
      onDone();
    } else {
      setSaving(false);
      setError("Wallpaper could not be saved. Please try again.");
    }
  };

  return (
    <div className="mt-4 space-y-3 border-t border-black/10 pt-4 dark:border-white/10" aria-label="Choose wallpaper" aria-busy={loading || saving}>
      <p className="text-sm text-black/60 dark:text-white/60">Choose from Gallery. Add new photos or videos in the Gallery app.</p>
      {loading ? <p role="status" className="text-sm">Loading Gallery…</p> : null}
      <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto p-1" role="group" aria-label="Gallery wallpapers">
        {options.map((item) => (
          <button
            key={item.id} type="button" disabled={saving}
            aria-label={item.label} aria-pressed={selected?.id === item.id}
            onClick={() => setSelected(item)}
            className={`relative aspect-square overflow-hidden rounded-xl bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-os-accent disabled:opacity-50 ${selected?.id === item.id ? "ring-2 ring-os-accent ring-offset-2 dark:ring-offset-zinc-900" : ""}`}
          >
            {item.type === "video" ? (
              <><video src={item.url} muted playsInline preload="metadata" className="h-full w-full object-cover" /><Play aria-hidden="true" size={20} className="absolute bottom-2 left-2 text-white drop-shadow" /></>
            ) : <Image src={item.url} alt={item.label} fill sizes="(max-width: 640px) 30vw, 200px" unoptimized className="object-cover" />}
            {selected?.id === item.id ? <Check aria-hidden="true" size={20} className="absolute right-1 top-1 rounded-full bg-os-accent p-0.5 text-white" /> : null}
          </button>
        ))}
      </div>
      {!loading && !error && items.length === 0 ? <p className="text-sm text-black/60 dark:text-white/60">No Gallery media yet. You can still use the default wallpaper.</p> : null}
      {selected ? (
        <div className="relative h-52 overflow-hidden rounded-2xl bg-black" aria-label="Selected wallpaper preview">
          {selected.type === "video" ? <video src={selected.url} autoPlay loop muted playsInline className="h-full w-full object-cover" /> : <Image src={selected.url} alt="Selected wallpaper preview" fill sizes="(max-width: 640px) 90vw, 600px" unoptimized className="object-cover" />}
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">Preview</span>
        </div>
      ) : null}
      {error ? <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={!selected || saving || loading} onClick={apply} className="rounded-xl bg-os-accent px-4 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-os-accent disabled:opacity-50">{saving ? "Saving…" : "Set Wallpaper"}</button>
        <button type="button" disabled={saving} onClick={onCancel} className="rounded-xl bg-black/5 px-4 py-3 text-sm font-medium dark:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-os-accent disabled:opacity-50">Cancel</button>
      </div>
    </div>
  );
}
