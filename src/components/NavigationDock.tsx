import React, { useRef } from "react";
import { Home, Briefcase, Cpu, Mail } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
  AnimatePresence,
} from "motion/react";

interface NavigationDockProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isMenuOpen: boolean;
}

interface DockItemProps {
  id: string;
  icon: any;
  label: string;
  isActive: boolean;
  mouseX: MotionValue<number>;
  onClick: () => void;
  key?: any;
}

function DockItem({
  id,
  icon: Icon,
  label,
  isActive,
  mouseX,
  onClick,
}: DockItemProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: 0,
    };

    return val - bounds.x - bounds.width / 2;
  });

  const sizeTransform = useTransform(
    distance,
    [-100, 0, 100],
    [45, 52, 45]
  );

  const size = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 180,
    damping: 15,
  });

  const iconSizeTransform = useTransform(
    distance,
    [-100, 0, 100],
    [19, 21, 19]
  );

  const iconSize = useSpring(iconSizeTransform, {
    mass: 0.1,
    stiffness: 180,
    damping: 15,
  });

  return (
    <div className="flex flex-col items-center justify-center h-[60px] sm:h-14 relative group">
      <span className="hidden sm:block absolute bottom-18 bg-[#050505]/95 text-white text-[8px] uppercase tracking-[0.2em] font-black px-2 py-1 rounded border border-white/10 opacity-0 pointer-events-none group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-300 translate-y-1.5 group-hover:translate-y-0 whitespace-nowrap shadow-[0_5px_15px_rgba(0,0,0,0.8)] z-50">
        {label}
      </span>

      <motion.button
        ref={ref}
        onClick={onClick}
        style={{
          width: size,
          height: size,
        }}
        className={`relative flex items-center justify-center rounded-xl transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          isActive
            ? "bg-primary-container text-white shadow-[0_0_15px_rgba(220,20,60,0.4)] border border-[#ff3355]/30"
            : "bg-[#111111]/85 text-white/70 hover:text-white border border-white/5 hover:border-white/10 hover:bg-[#1a1a1a]"
        }`}
        id={`dock-nav-${id}`}
        title={label}
        aria-label={label}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          style={{
            width: iconSize,
            height: iconSize,
          }}
          className="flex items-center justify-center"
        >
          <Icon className="w-full h-full" />
        </motion.div>
      </motion.button>

      <span
        className={`sm:hidden mt-1 font-mono text-[7px] leading-none uppercase tracking-[0.08em] ${
          isActive ? "text-primary" : "text-white/55"
        }`}
      >
        {label}
      </span>

      {isActive && (
        <motion.span
          layoutId="activeDot"
          className="hidden sm:block w-1 h-1 bg-primary-container rounded-full mt-2 shadow-[0_0_5px_#dc143c]"
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 28,
          }}
        />
      )}
    </div>
  );
}

export default function NavigationDock({
  activeSection,
  onNavigate,
  isMenuOpen,
}: NavigationDockProps) {
  const items = [
    {
      id: "hero",
      icon: Home,
      label: "Home",
    },
    {
      id: "work",
      icon: Briefcase,
      label: "Chronicles",
    },
    {
      id: "expertise",
      icon: Cpu,
      label: "Ecosystem",
    },
    {
      id: "contact",
      icon: Mail,
      label: "Connect",
    },
  ];

  const mouseX = useMotionValue(Infinity);

  return (
    <AnimatePresence>
      {!isMenuOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 40,
            scale: 0.95,
          }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          onMouseMove={(e) => mouseX.set(e.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          role="navigation"
          aria-label="Quick section navigation"
          style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
          className="fixed left-1/2 -translate-x-1/2 z-80 flex gap-2.5 sm:gap-4 px-3 sm:px-5 py-2 items-center justify-center backdrop-blur-xl saturate-150 bg-[#070707]/80 border border-white/10 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.8)] h-[76px] sm:h-17 w-[calc(100vw-2rem)] max-w-[17.5rem] sm:w-77.5 sm:max-w-none origin-bottom select-none"
        >
          {items.map((item) => (
            <DockItem
              key={item.id}
              id={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activeSection === item.id}
              mouseX={mouseX}
              onClick={() => onNavigate(item.id)}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}