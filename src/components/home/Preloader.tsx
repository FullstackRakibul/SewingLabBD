import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const SESSION_KEY = "sewinglab_preloader_shown_v1";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    try {
      if (typeof window === "undefined") return false;
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [splitCurtain, setSplitCurtain] = useState(false);

  useEffect(() => {
    if (!visible) return;

    if (prefersReduced) {
      setVisible(false);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore storage error
      }
      return;
    }

    const splitTimer = window.setTimeout(() => {
      setSplitCurtain(true);
    }, 850);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore storage error
      }
    }, 1750);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible, prefersReduced]);

  const handleSkip = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage error
    }
  };

  const letters = "SEWING LAB".split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden"
          aria-label="Loading Sewing Lab"
        >
          {/* Left Curtain Panel */}
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: splitCurtain ? "-100%" : "0%" }}
            transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#0A0A0A]"
          />

          {/* Right Curtain Panel */}
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: splitCurtain ? "100%" : "0%" }}
            transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#0A0A0A]"
          />

          {/* Center Wordmark & Horizontal Hairline */}
          <motion.div
            animate={{ opacity: splitCurtain ? 0 : 1 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
          >
            <div className="flex items-center overflow-hidden">
              {letters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.12 + idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    idx < 6
                      ? "font-display text-2xl sm:text-4xl font-bold tracking-[0.18em] text-[var(--sl-accent)]"
                      : "font-display text-2xl sm:text-4xl font-bold tracking-[0.18em] text-white"
                  }
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
              className="mt-4 h-[1px] w-44 sm:w-64 origin-left bg-[var(--sl-accent)]"
            />

            <button
              type="button"
              onClick={handleSkip}
              className="mt-8 text-[11px] tracking-[0.2em] text-neutral-500 hover:text-white transition-colors uppercase cursor-pointer"
            >
              Skip
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
