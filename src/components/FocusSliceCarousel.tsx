import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { Project } from "../types";

interface FocusSliceCarouselProps {
  projects: Project[];
}

export default function FocusSliceCarousel({
  projects,
}: FocusSliceCarouselProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div className="w-full relative py-12 md:py-20 overflow-hidden select-none">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 md:mb-12 relative z-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.25em] font-bold">
              PORTFOLIO CHRONICLES
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
            Selected Work
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="hidden lg:flex gap-4 h-120 lg:h-130 w-full items-stretch overflow-hidden">
          {projects.map((project, idx) => {
            const isActive = activeIndex === idx;

            return (
              <motion.div
                key={project.id}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                animate={{
                  flexGrow: isActive ? 9 : 1,
                  minWidth: 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 160,
                  damping: 24,
                  mass: 0.8,
                }}
                className={`relative rounded-2xl border ${
                  isActive
                    ? "border-primary/40"
                    : "border-white/5"
                } bg-[#0c0c0c] overflow-hidden cursor-pointer group shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-colors duration-500 flex flex-col`}
                data-cursor="view"
              >
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      filter: isActive
                        ? "brightness(0.28) scale(1.02)"
                        : "brightness(0.18) grayscale(0.55)",
                    }}
                    referrerPolicy="no-referrer"
                  />

                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-80"
                    }`}
                    style={{
                      backgroundImage: isActive
                        ? "linear-gradient(to top, #000 0%, #000 42%, rgba(0,0,0,0.78) 62%, rgba(0,0,0,0.12) 100%)"
                        : "linear-gradient(to top, #000 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
                    }}
                  />
                </div>

                <AnimatePresence>
                  {!isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 flex flex-col items-center justify-between py-10 z-20 pointer-events-none"
                    >
                      <span className="font-mono text-sm text-primary/70 font-bold">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="writing-mode-vertical-rl transform rotate-180 font-display text-sm font-extrabold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
                        {project.title}
                      </div>

                      <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">
                        {project.category.split(" ")[0]}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute inset-0 p-8 flex flex-col justify-between z-20 pointer-events-none">
                  <div
                    className={`flex justify-between items-start transition-all duration-500 ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-4"
                    }`}
                  >
                    <div className="font-mono text-xs text-white/50 bg-black/50 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/5 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      CHRONICLE {String(idx + 1).padStart(2, "0")}
                    </div>

                    <span className="font-mono text-xs text-white/40 uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  <div
                    className={`space-y-4 transition-all duration-500 delay-75 ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
                        {project.title}
                      </h3>

                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[8px] md:text-[9px] px-3 py-0.5 border border-white/10 bg-white/5 rounded-full text-white/80 hover:text-white hover:border-primary-container/40 hover:bg-primary-container/10 hover:shadow-[0_0_10px_rgba(220,20,60,0.15)] transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-on-surface-variant/80 font-sans leading-relaxed max-w-xl">
                      {project.description}
                    </p>

                    <div className="pt-4 border-t border-white/5 flex items-center gap-3 pointer-events-auto">
                      {project.link &&
                      project.link !== "#" &&
                      project.link !== "" ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[10px] text-white hover:text-primary transition-colors flex items-center gap-1.5 group/link bg-primary-container border border-primary-container/80 px-4 py-2 rounded-xl hover:bg-primary-container/90 hover:shadow-[0_0_15px_rgba(220,20,60,0.4)]"
                        >
                          EXPLORE LIVE PLATFORM

                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                        </a>
                      ) : (
                        <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest bg-white/5 border border-white/5 px-3.5 py-2 rounded-xl">
                          [ NO PUBLIC PREVIEW ]
                        </span>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[10px] text-white/80 hover:text-white transition-colors flex items-center gap-1.5 group/github bg-white/5 border border-white/10 px-4 py-2 rounded-xl hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                        >
                          <Github className="w-3.5 h-3.5 group-hover/github:scale-110 transition-transform text-white/60 group-hover/github:text-white" />

                          VIEW SOURCE CODE
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="lg:hidden flex flex-col gap-4 w-full">
          {projects.map((project, idx) => {
            const isActive = activeIndex === idx;

            return (
              <motion.div
                key={project.id}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  height: isActive ? "320px" : "80px",
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 24,
                }}
                className={`relative rounded-xl border ${
                  isActive
                    ? "border-primary/40"
                    : "border-white/5"
                } bg-[#0c0c0c] overflow-hidden cursor-pointer flex flex-col`}
              >
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-500"
                    style={{
                      filter: isActive
                        ? "brightness(0.35)"
                        : "brightness(0.2)",
                    }}
                    referrerPolicy="no-referrer"
                  />

                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: isActive
                        ? "linear-gradient(to top, #000 0%, #000 45%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.15) 100%)"
                        : "linear-gradient(to right, #000 0%, rgba(0,0,0,0.88) 45%, rgba(0,0,0,0.4) 80%, rgba(0,0,0,0.18) 100%)",
                    }}
                  />
                </div>

                {!isActive ? (
                  <div className="absolute inset-0 px-6 flex items-center justify-between z-10">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-primary font-bold">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">
                        {project.title}
                      </h3>
                    </div>

                    <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest">
                      {project.category.split(" ")[0]}
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-[9px] text-white/50 bg-black/50 px-2.5 py-0.5 rounded-full border border-white/5 uppercase">
                        CHRONICLE {String(idx + 1).padStart(2, "0")}
                      </span>

                      <span className="font-mono text-[9px] text-white/40 uppercase">
                        {project.category}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
                        {project.title}
                      </h3>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[8px] px-2.5 py-0.5 border border-white/10 bg-white/5 rounded-full text-white/80 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <p className="text-[10px] sm:text-xs text-on-surface-variant/80 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="pt-2 border-t border-white/5 flex items-center gap-2">
                        {project.link &&
                        project.link !== "#" &&
                        project.link !== "" ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[9px] text-white hover:text-primary transition-colors flex items-center gap-1 bg-primary-container border border-primary-container/80 px-2.5 py-1 rounded-md hover:bg-primary-container/90"
                          >
                            EXPLORE
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest bg-white/5 px-2 py-1 rounded border border-white/5">
                            [ NO PREVIEW ]
                          </span>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[9px] text-white/80 hover:text-white transition-colors flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md hover:bg-white/10"
                          >
                            <Github className="w-3 h-3 text-white/60" />
                            GITHUB
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}