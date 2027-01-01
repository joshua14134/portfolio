import React from "react";
import {
  Cpu,
  Code2,
  Brain,
  Globe,
  Workflow,
  Laptop,
  Database,
  Terminal,
  Shield,
  Eye,
  Layers,
} from "lucide-react";

const ROW_1_ITEMS = [
  { name: "React 19", icon: Globe, desc: "Front-end engine" },
  { name: "Next.js 15", icon: Laptop, desc: "Server framework" },
  { name: "Node.js", icon: Database, desc: "Runtime system" },
  { name: "Deep Learning", icon: Brain, desc: "Intelligence layer" },
  { name: "Three.js", icon: Cpu, desc: "Spatial 3D graphics" },
  { name: "Express", icon: Workflow, desc: "API Orchestration" },
  { name: "Google BigQuery", icon: Database, desc: "Data warehouse" },
  { name: "Alteryx", icon: Layers, desc: "Analytics automation" },
];

const ROW_2_ITEMS = [
  { name: "TypeScript", icon: Code2, desc: "Typed programming" },
  { name: "Python 3.12", icon: Terminal, desc: "ML, Models & Math" },
  { name: "Tailwind CSS", icon: Layers, desc: "Premium layouts" },
  { name: "ESP32 IoT", icon: Cpu, desc: "Physical computing" },
  { name: "YOLOv8", icon: Eye, desc: "Computer vision" },
  { name: "Docker & Cloud", icon: Shield, desc: "Secure containers" },
  { name: "Excel Analytics", icon: Laptop, desc: "Segmentation & reports" },
  { name: "Supabase", icon: Database, desc: "Auth & Postgres" },
];

export default function TechTicker() {
  const row1Duplicated = [...ROW_1_ITEMS, ...ROW_1_ITEMS];
  const row2Duplicated = [...ROW_2_ITEMS, ...ROW_2_ITEMS];

  return (
    <div className="relative w-full py-10 sm:py-14 md:py-16 bg-[#080808]/80 border-y border-white/5 overflow-hidden select-none my-12 md:my-24 crimson-glow">
      <div className="absolute inset-y-0 left-0 w-8 sm:w-16 md:w-32 bg-linear-to-r from-[#050505] via-[#050505]/70 to-transparent z-10 pointer-events-none" />

      <div className="absolute inset-y-0 right-0 w-8 sm:w-16 md:w-32 bg-linear-to-l from-[#050505] via-[#050505]/70 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 md:mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-widest bg-primary-container text-on-primary-container uppercase">
              Create Without Limits
            </span>

            <span className="text-[10px] font-mono tracking-widest text-primary font-bold uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
              INTEGRATION LAB
            </span>
          </div>

          <h3 className="font-display text-xl md:text-3xl font-extrabold uppercase tracking-tight text-white">
            Crafting Digital Experiences That Move
          </h3>
        </div>
      </div>

      <div className="space-y-6 md:space-y-8">
        <div className="w-full overflow-hidden flex relative">
          <div
            className="flex gap-6 items-center whitespace-nowrap animate-marquee-left hover:[animation-play-state:paused] cursor-pointer py-2"
            style={{
              display: "flex",
              width: "max-content",
            }}
          >
            {row1Duplicated.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={`r1-${index}`}
                  className="flex items-center gap-4 bg-white/2 hover:bg-white/[0.07] border border-white/10 hover:border-primary/40 rounded-xl p-4 md:p-5 min-w-60 md:min-w-70 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(220,20,60,0.15)] group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-primary/5 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-2.5 rounded-lg bg-white/5 text-primary group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>

                  <div className="flex flex-col">
                    <span className="font-display font-extrabold text-sm md:text-base text-white tracking-wider uppercase group-hover:text-primary transition-colors">
                      {item.name}
                    </span>

                    <span className="font-mono text-[9px] text-on-surface-variant/50 uppercase tracking-widest mt-0.5">
                      {item.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full overflow-hidden flex relative">
          <div
            className="flex gap-6 items-center whitespace-nowrap animate-marquee-right hover:[animation-play-state:paused] cursor-pointer py-2"
            style={{
              display: "flex",
              width: "max-content",
            }}
          >
            {row2Duplicated.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={`r2-${index}`}
                  className="flex items-center gap-4 bg-white/2 hover:bg-white/[0.07] border border-white/10 hover:border-tertiary/40 rounded-xl p-4 md:p-5 min-w-60 md:min-w-70 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(151,60,239,0.15)] group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-tertiary/5 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-2.5 rounded-lg bg-white/5 text-tertiary group-hover:scale-110 group-hover:bg-tertiary/20 group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>

                  <div className="flex flex-col">
                    <span className="font-display font-extrabold text-sm md:text-base text-white tracking-wider uppercase group-hover:text-tertiary transition-colors">
                      {item.name}
                    </span>

                    <span className="font-mono text-[9px] text-on-surface-variant/50 uppercase tracking-widest mt-0.5">
                      {item.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marqueeLeft {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marqueeRight {
          0% {
            transform: translateX(-50%);
          }

          100% {
            transform: translateX(0);
          }
        }

        .animate-marquee-left {
          animation: marqueeLeft 36s linear infinite;
        }

        .animate-marquee-right {
          animation: marqueeRight 36s linear infinite;
        }
      `}</style>
    </div>
  );
}