import React, { useEffect, useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";

interface TrailPoint {
  x: number;
  y: number;
  id: number;
  color: string;
}

export default function CursorGlow() {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const activeElementRef = useRef<HTMLElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const mainSpringConfig = {
    damping: 28,
    stiffness: 350,
    mass: 0.4,
  };

  const cursorX = useSpring(mouseX, mainSpringConfig);
  const cursorY = useSpring(mouseY, mainSpringConfig);

  const lastPos = useRef({
    x: 0,
    y: 0,
    time: Date.now(),
  });

  const lastStateUpdateTime = useRef(0);

  const [angle, setAngle] = useState(0);
  const [speed, setSpeed] = useState(0);

  const [glowColor, setGlowColor] = useState(
    "rgba(220, 20, 60, 0.45)"
  );

  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const trailIdCounter = useRef(0);

  useEffect(() => {
    setIsMounted(true);

    const mediaQuery = window.matchMedia("(hover: hover)");

    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();

      const activeEl = activeElementRef.current;

      if (activeEl) {
        const rect = activeEl.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const pullStrength = 0.22;

        const targetX =
          centerX + (e.clientX - centerX) * pullStrength;

        const targetY =
          centerY + (e.clientY - centerY) * pullStrength;

        mouseX.set(targetX);
        mouseY.set(targetY);
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }

      if (!isVisible) {
        setIsVisible(true);
      }

      if (now - lastStateUpdateTime.current < 16) {
        return;
      }

      lastStateUpdateTime.current = now;

      const dt = Math.max(
        now - lastPos.current.time,
        1
      );

      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;

      const instSpeed =
        Math.sqrt(dx * dx + dy * dy) / dt;

      if (instSpeed > 0.05) {
        const targetAngle =
          Math.atan2(dy, dx) * (180 / Math.PI);

        setAngle(targetAngle);

        const cappedSpeed = Math.min(
          instSpeed * 2.2,
          4.0
        );

        setSpeed(cappedSpeed);

        if (instSpeed > 1.5) {
          setGlowColor(
            "rgba(123, 94, 167, 0.7)"
          );
        } else {
          setGlowColor(
            "rgba(220, 20, 60, 0.65)"
          );
        }

        if (Math.random() < 0.3) {
          const colors = [
            "#DC143C",
            "#7b5ea7",
            "#ffb77b",
          ];

          const selectedColor =
            colors[
              Math.floor(
                Math.random() * colors.length
              )
            ];

          const newPoint: TrailPoint = {
            x: e.clientX,
            y: e.clientY,
            id: trailIdCounter.current++,
            color: selectedColor,
          };

          setTrail((prev) => [
            ...prev.slice(-6),
            newPoint,
          ]);
        }
      } else {
        setSpeed((s) => s * 0.85);
      }

      lastPos.current = {
        x: e.clientX,
        y: e.clientY,
        time: now,
      };
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (!target) return;

      const clickable = target.closest(
        "button, a, [role='button'], .cursor-pointer"
      ) as HTMLElement;

      if (clickable) {
        activeElementRef.current = clickable;
        setIsHoveringClickable(true);

        const isProject =
          clickable.closest("[data-cursor='view']") ||
          clickable.getAttribute("data-cursor") === "view" ||
          clickable.closest("#work");

        const isLink =
          clickable.tagName.toLowerCase() === "a" &&
          !isProject;

        if (isProject) {
          setCursorText("VIEW");
        } else if (isLink) {
          setCursorText("OPEN");
        } else {
          setCursorText("");
        }
      } else {
        activeElementRef.current = null;
        setIsHoveringClickable(false);
        setCursorText("");
      }
    };

    const trailInterval = setInterval(() => {
      setTrail((prev) => prev.slice(1));
    }, 120);

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    document.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    document.addEventListener(
      "mouseenter",
      handleMouseEnter
    );

    window.addEventListener(
      "mouseover",
      handleMouseOver
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      document.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      document.removeEventListener(
        "mouseenter",
        handleMouseEnter
      );

      window.removeEventListener(
        "mouseover",
        handleMouseOver
      );

      clearInterval(trailInterval);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isMounted) return null;

  return (
    <>
      {isVisible && (
        <div
          className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
          style={{ mixBlendMode: "screen" }}
        >
          <motion.div
            style={{
              x: cursorX,
              y: cursorY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="absolute w-150 h-150 rounded-full bg-[radial-gradient(circle_at_center,rgba(220,20,60,0.09)_0%,rgba(123,94,167,0.05)_40%,transparent_70%)] blur-3xl"
          />
        </div>
      )}

      {isVisible && (
        <div className="pointer-events-none fixed inset-0 z-9998 overflow-hidden select-none">
          <AnimatePresence>
            {trail.map((point) => (
              <motion.div
                key={point.id}
                initial={{
                  opacity: 0.8,
                  scale: 1,
                }}
                animate={{
                  opacity: 0,
                  scale: 0.1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                }}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  left: point.x - 4,
                  top: point.y - 4,
                  backgroundColor: point.color,
                  filter: `blur(1px) drop-shadow(0 0 6px ${point.color})`,
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {isVisible && (
        <motion.div
          className="pointer-events-none fixed top-0 left-0 z-9999 hidden lg:block -translate-x-1/2 -translate-y-1/2"
          style={{
            x: cursorX,
            y: cursorY,
          }}
        >
          <motion.div
            style={{
              rotate: angle,
              scaleX: 1 + speed * 0.15,
              scaleY: 1 - speed * 0.08,
            }}
            animate={{
              width: isHoveringClickable ? 48 : 22,
              height: isHoveringClickable ? 48 : 22,
              backgroundColor: isHoveringClickable
                ? "rgba(123, 94, 167, 0.25)"
                : "rgba(220, 20, 60, 0.15)",
              borderColor: isHoveringClickable
                ? "rgba(123, 94, 167, 0.8)"
                : "rgba(255, 255, 255, 0.25)",
              borderWidth: 1.5,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 25,
            }}
            className="rounded-full flex items-center justify-center relative shadow-[0_0_18px_rgba(220,20,60,0.35)]"
          >
            {!cursorText && (
              <motion.div
                animate={{
                  x: speed * 1.5,
                  scale: isHoveringClickable
                    ? 0.3
                    : 1,
                  backgroundColor:
                    isHoveringClickable
                      ? "rgba(255,183,123,1)"
                      : "rgba(255,255,255,0.9)",
                }}
                className="w-1.5 h-1.5 rounded-full relative"
              >
                <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1 bg-white rounded-r-full rotate-45 transform origin-left opacity-60" />

                <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1 bg-white rounded-r-full -rotate-45 transform origin-left opacity-60" />
              </motion.div>
            )}

            <span
              className="absolute inset-0.5 rounded-full opacity-60 blur-[2px]"
              style={{
                backgroundColor: glowColor,
              }}
            />
          </motion.div>

          {cursorText && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.6,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="absolute inset-0 flex items-center justify-center z-30"
            >
              <span className="font-mono text-[8px] font-black tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {cursorText}
              </span>
            </motion.div>
          )}
        </motion.div>
      )}
    </>
  );
}