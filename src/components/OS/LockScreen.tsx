"use client";

import { motion } from "framer-motion";
import { UserRound } from "lucide-react";
import { useClock } from "../../hooks/useClock";
import { useWallpaper } from "../../context/WallpaperContext";

type LockScreenProps = {
  onUnlock: () => void;
};

const LockScreen = ({ onUnlock }: LockScreenProps) => {
  const { formattedTime, formattedDate } = useClock();
  const { wallpaper, type } = useWallpaper();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      className="absolute top-0 left-0 w-full h-full overflow-y-auto bg-cover bg-center flex flex-col items-center justify-between pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] pt-[calc(2.5rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pl-[max(2.5rem,env(safe-area-inset-left))] sm:pr-[max(2.5rem,env(safe-area-inset-right))] sm:pt-[calc(4rem+env(safe-area-inset-top))] sm:pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-white z-[100] transition-all duration-700"
      style={{
        backgroundImage: type === 'image' ? `url(${wallpaper})` : undefined,
      }}
      onClick={onUnlock}
    >
      {type === 'video' && (
        <video
          src={wallpaper}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
      )}
      <div className="flex-shrink-0 h-6 sm:h-11" />

      <div className="text-center mt-4 sm:mt-10">
        <p className="text-6xl sm:text-7xl font-extralight tracking-tighter m-0">{formattedTime}</p>
        <p className="text-xl font-normal mt-1 opacity-80">{formattedDate}</p>
      </div>

      <div className="flex-1 w-full flex flex-col items-center justify-start pt-5 sm:pt-10 gap-2.5">
        <div className="w-full max-w-[360px] rounded-3xl border border-white/20 bg-black/45 p-4 text-left shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white/20">
              <UserRound size={19} aria-hidden="true" />
            </div>
            <p className="flex-1 text-xs font-semibold uppercase tracking-wide text-white/90">Portfolio</p>
            <span className="text-xs text-white/70">now</span>
          </div>
          <h1 className="mt-3 text-base font-semibold leading-tight">Syauqi Suhaimi</h1>
          <p className="mt-1 text-sm leading-snug text-white/90">
            Fullstack Developer based in Malaysia. I build web and app experiences focused on performance and user experience.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2.5 opacity-60 animate-pulse-slow">
        <div className="w-36 h-1.5 bg-white rounded-full" />
        <span className="text-center text-sm">Swipe to explore the portfolio</span>
      </div>
    </motion.div>
  );
};

export default LockScreen;
