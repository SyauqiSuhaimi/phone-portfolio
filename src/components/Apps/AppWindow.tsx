"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
// import { useSwipe } from "../../hooks/useSwipe";
import type { AppConfig } from "../../config/apps";

type AppWindowProps = {
  app: AppConfig;
  onClose: () => void;
  children: ReactNode;
};

const AppWindow = ({ app, onClose, children }: AppWindowProps) => {


  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="absolute top-0 left-0 w-full h-full bg-white dark:bg-black z-[200] flex flex-col"

    >
      <div className="h-[calc(3rem+env(safe-area-inset-top))] shrink-0 pt-[env(safe-area-inset-top)] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-black/5 dark:border-white/10">
        <span className="font-semibold text-black dark:text-white">{app.name}</span>
      </div>

      <div
        className={`flex-1 min-h-0 overflow-y-auto pt-5 pb-[calc(6rem+env(safe-area-inset-bottom))] bg-gray-50 dark:bg-gray-950 ${
          app.id === "wordle"
            ? "pl-[max(0.25rem,env(safe-area-inset-left))] pr-[max(0.25rem,env(safe-area-inset-right))]"
            : "pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))]"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
};

export default AppWindow;
