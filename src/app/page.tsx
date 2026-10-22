import App from "@/App";
import type { Metadata } from "next";
import { WallpaperProvider } from "../context/WallpaperContext";
import { NotificationProvider } from "../context/NotificationContext";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <NotificationProvider>
      <WallpaperProvider>
        <App />
      </WallpaperProvider>
    </NotificationProvider>
  );
}
