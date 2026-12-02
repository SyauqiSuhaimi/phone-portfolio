"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, type Transition } from "framer-motion";
import StatusBar from "./StatusBar";
import AppGrid from "./AppGrid";
import ControlCenter from "./ControlCenter";
import CaseStudyApp from "../Apps/CaseStudy";
import Skills from "../Apps/Skills";
import { useSwipe } from "../../hooks/useSwipe";
import { useWallpaper } from "../../context/WallpaperContext";

type HomeScreenProps = {
  onAppClick: (id: string, origin?: DOMRect) => void;
};

const HomeScreen = ({ onAppClick }: HomeScreenProps) => {
  const [overlay, setOverlay] = useState<"control" | "search" | null>(null);
  const [screenIndex, setScreenIndex] = useState(0);
  const prevScreenIndex = useRef(0);
  const homeGridRef = useRef<HTMLDivElement>(null);
  const homeScrollStart = useRef(0);
  // const [direction, setDirection] = useState(0); // Removing duplicate
  const { wallpaper, type } = useWallpaper();

  const handleSwipeUp = () => {
    if (screenIndex === 0) setOverlay("search");
  };

  const handleSwipeDown = () => {
    if (screenIndex === 0 && homeScrollStart.current === 0) {
      setOverlay("control");
    }
  };

  const handleSwipeLeft = () => {
    if (screenIndex < 1) {
      navigateToScreen(screenIndex + 1);
    }
  };

  const handleSwipeRight = () => {
    if (screenIndex > -1) {
      navigateToScreen(screenIndex - 1);
    }
  };

  const navigateToScreen = (index: number) => {
    prevScreenIndex.current = screenIndex;
    setScreenIndex(index);
  };

  const closeOverlay = () => {
    setOverlay(null);
  };

  const swipeHandlers = useSwipe({
    onSwipeUp: handleSwipeUp,
    onSwipeDown: handleSwipeDown,
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight,
  });

  // Calculate direction based on screen index change
  const getDirection = (current: number, previous: number) => {
    return current > previous ? 1 : -1;
  };

  const direction = getDirection(screenIndex, prevScreenIndex.current);

  const pageVariants = {
    enter: (dir) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  const pageTransition: Transition = {
    type: "spring",
    stiffness: 300,
    damping: 30,
  };

  return (
    <div
      className="w-full h-full bg-cover bg-center flex flex-col relative overflow-hidden transition-all duration-700"
      style={{
        backgroundImage: type === 'image' ? `url(${wallpaper})` : undefined,
      }}
      {...swipeHandlers}
      onTouchStartCapture={() => {
        homeScrollStart.current = homeGridRef.current?.scrollTop ?? 0;
      }}
      onMouseDownCapture={() => {
        homeScrollStart.current = homeGridRef.current?.scrollTop ?? 0;
      }}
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
      <StatusBar />

      <div className="flex-1 min-h-0 w-full relative">
        <AnimatePresence initial={false} custom={direction}>
          {screenIndex === 0 && (
            <motion.div
              key="home"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={pageTransition}
              className="absolute top-0 left-0 w-full h-full flex flex-col"
            >
              <div
                ref={homeGridRef}
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain pt-[calc(2.75rem+env(safe-area-inset-top))] pb-[calc(8rem+env(safe-area-inset-bottom))] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
              >
                <AppGrid onAppClick={onAppClick} />
              </div>
              {/* <Dock onAppClick={onAppClick} /> */}
            </motion.div>
          )}

          {screenIndex === -1 && (
            <motion.div
              key="case-study"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={pageTransition}
              className="absolute top-0 left-0 w-full h-full flex flex-col pt-[calc(4rem+env(safe-area-inset-top))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pb-[calc(8rem+env(safe-area-inset-bottom))] overflow-y-auto"
            >
              <CaseStudyApp />
            </motion.div>
          )}

          {screenIndex === 1 && (
            <motion.div
              key="skills"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={pageTransition}
              className="absolute top-0 left-0 w-full h-full flex flex-col pt-[calc(4rem+env(safe-area-inset-top))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pb-[calc(8rem+env(safe-area-inset-bottom))] overflow-y-auto"
            >
              <Skills />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav
        aria-label="Home screens"
        className="absolute bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-0 w-full flex justify-center gap-1 z-50"
      >
        {[
          { index: -1, label: "Case studies" },
          { index: 0, label: "Home" },
          { index: 1, label: "Skills" },
        ].map(({ index, label }) => (
          <button
            key={index}
            type="button"
            aria-label={`Show ${label}`}
            aria-pressed={screenIndex === index}
            onClick={() => navigateToScreen(index)}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full transition-transform ${screenIndex === index ? "bg-os-accent scale-125" : "bg-white/50"}`}
            />
          </button>
        ))}
      </nav>

      <AnimatePresence>
        {overlay === "control" && <ControlCenter onClose={closeOverlay} />}
        {/* {overlay === 'search' && <SearchPanel onClose={closeOverlay} />} */}
      </AnimatePresence>
    </div>
  );
};

export default HomeScreen;
