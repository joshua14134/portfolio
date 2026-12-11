import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  type Transition,
} from "motion/react";

interface PreloaderProps {
  onComplete?: () => void;
  fillColor?: string;
}

export default function Preloader({
  onComplete,
  fillColor = "rgb(220, 20, 60)",
}: PreloaderProps) {
  const [variant, setVariant] = useState<1 | 2 | 3 | 4>(1);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      onComplete?.();
      return;
    }

    const isCompactDevice = window.matchMedia("(max-width: 767px), (hover: none)").matches;
    const phaseDelays = isCompactDevice ? [400, 600, 800, 2200] : [1000, 1200, 1400, 2600];

    const timer1 = setTimeout(() => setVariant(2), phaseDelays[0]);
    const timer2 = setTimeout(() => setVariant(3), phaseDelays[1]);
    const timer3 = setTimeout(() => setVariant(4), phaseDelays[2]);
    const timer4 = setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, phaseDelays[3]);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  const columns = [
    { id: 1, label: "Column 1" },
    { id: 2, label: "Column 2" },
    { id: 3, label: "Column 3" },
    { id: 4, label: "Column 4" },
    { id: 5, label: "Column 5" },
  ];

  const isCollapsed = (index: number) => {
    if (variant === 2) {
      return index === 2;
    }

    if (variant === 3) {
      return index === 1 || index === 2 || index === 3;
    }

    if (variant === 4) {
      return true;
    }

    return false;
  };

  const transition: Transition = {
    duration: 1.2,
    ease: [1, 0, 0.56, 1],
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div
          className="fixed inset-0 z-9999 bg-transparent pointer-events-none overflow-hidden flex"
          id="framer-preloader"
        >
          {columns.map((col, index) => (
            <motion.div
              key={col.id}
              initial={{ scaleY: 1 }}
              animate={{
                scaleY: isCollapsed(index) ? 0 : 1,
              }}
              exit={{
                scaleY: 0,
              }}
              transition={transition}
              style={{
                width: "20%",
                height: "100%",
                backgroundColor: fillColor,
                transformOrigin: "top",
                borderLeft:
                  index > 0
                    ? "1px solid rgba(255, 255, 255, 0.15)"
                    : "none",
                pointerEvents: "auto",
              }}
              className="relative shadow-[0_0_30px_rgba(0,0,0,0.5)]"
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}