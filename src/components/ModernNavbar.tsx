import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";
import resumePdf from "../assets/resume/Joshua_Colaco_Resume.pdf";

interface ModernNavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isHeaderVisible: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export default function ModernNavbar({
  activeSection,
  onNavigate,
  isHeaderVisible,
  isMenuOpen,
  setIsMenuOpen,
}: ModernNavbarProps) {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "work", label: "Chronicles" },
    { id: "expertise", label: "Ecosystem" },
    { id: "contact", label: "Connect" },
  ];

  return (
    <div className="fixed top-4 sm:top-6 left-0 w-full z-100 px-4 md:px-8 xl:px-12 pointer-events-none">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: isHeaderVisible ? 0 : -140,
          opacity: isHeaderVisible ? 1 : 0,
        }}
        transition={{
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="max-w-345 mx-auto w-full pointer-events-auto"
      >
        <div
          id="navbar-floating-container"
          className="h-13 sm:h-15.5 bg-[#070707]/85 backdrop-blur-3xl border border-primary-container/20 group-hover/navbar:border-primary-container/35 rounded-full px-4 sm:px-6 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.85),0_1px_3px_rgba(255,255,255,0.06)_inset] relative group/navbar transition-all duration-500"
        >
          <div className="absolute inset-x-16 top-0 h-px bg-linear-to-r from-transparent via-primary-container/25 to-transparent pointer-events-none" />

          <button
            onClick={() => onNavigate("hero")}
            className="flex items-center gap-2.5 pl-1 group/logo cursor-pointer bg-transparent border-0 text-left focus:outline-none"
          >
            <div className="relative flex items-center justify-center">
              <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_12px_rgba(220,20,60,0.95)]" />

              <div className="absolute w-2 h-2 bg-primary rounded-full animate-ping opacity-70 pointer-events-none" />
            </div>

            <div className="flex flex-col">
              <span className="font-display font-black text-xs sm:text-sm uppercase tracking-tighter text-white group-hover/logo:text-primary transition-colors duration-300 leading-none">
                JOSHUA COLACO
              </span>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-1.5 bg-white/3 border border-white/4 p-0.5 rounded-full relative">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const isHovered = hoveredTab === link.id;

              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  onMouseEnter={() =>
                    setHoveredTab(link.id)
                  }
                  onMouseLeave={() =>
                    setHoveredTab(null)
                  }
                  className={`relative px-4 py-1.5 font-mono text-[9px] uppercase tracking-widest transition-colors duration-300 cursor-pointer bg-transparent border-0 z-10 focus:outline-none select-none rounded-full ${
                    isActive
                      ? "text-white font-bold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActiveTab"
                      className="absolute inset-0 bg-primary-container rounded-full z-[-1] shadow-[0_4px_14px_rgba(220,20,60,0.4)]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 28,
                      }}
                    />
                  )}

                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="navHoverTab"
                      className="absolute inset-0 bg-white/8 border border-white/6 rounded-full z-[-2]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 28,
                      }}
                    />
                  )}

                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <motion.a
              id="navbar-resume-btn"
              whileHover={{
                scale: 1.04,
                y: -0.5,
                backgroundColor: "#ffffff",
                boxShadow:
                  "0 8px 24px rgba(255, 179, 179, 0.45)",
              }}
              whileTap={{ scale: 0.96 }}
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-4 h-8 sm:h-9 rounded-full bg-primary text-black font-mono text-[9px] uppercase tracking-widest font-black transition-all cursor-pointer decoration-none shadow-[0_4px_14px_rgba(255,179,179,0.3)] border border-white/10"
              style={{ color: "#000000" }}
            >
              <span>View Resume</span>

              <ArrowUpRight className="w-3 h-3 text-black stroke-3" />
            </motion.a>

            <motion.button
              whileHover={{
                scale: 1.04,
                y: -0.5,
                backgroundColor:
                  "rgba(255,255,255,0.06)",
                borderColor:
                  "rgba(255,255,255,0.2)",
              }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate("contact")}
              className="hidden sm:flex items-center gap-1.5 px-4 h-8 sm:h-9 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white font-mono text-[9px] uppercase tracking-widest font-black transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.2)] focus:outline-none"
            >
              <Sparkles className="w-3 h-3 text-primary animate-pulse" />

              <span>Let's Chat</span>

              <ArrowUpRight className="w-3 h-3 opacity-50" />
            </motion.button>

            <button
              onClick={() =>
                setIsMenuOpen(!isMenuOpen)
              }
              className="p-2.5 text-white/80 hover:text-white transition-colors bg-white/5 hover:bg-white/10 border border-white/10 rounded-full cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="site-mobile-menu"
            >
              {isMenuOpen ? (
                <X className="w-4 h-4 text-primary" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>
    </div>
  );
}