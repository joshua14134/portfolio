import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Experience } from "../types";
import {
  Sparkles,
  Settings2,
  AreaChart,
  BrainCircuit,
  Rocket,
} from "lucide-react";

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export default function ExperienceTimeline({
  experiences,
}: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useTransform(
    scrollYProgress,
    [0.1, 0.95],
    [0, 1]
  );

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "rocket_launch":
        return Rocket;
      case "settings_suggest":
        return Settings2;
      case "analytics":
        return AreaChart;
      case "psychology":
        return BrainCircuit;
      case "auto_awesome":
        return Sparkles;
      default:
        return Rocket;
    }
  };

  return (
    <div ref={containerRef} className="relative py-12">
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5 hidden lg:block -translate-x-1/2" />

      <motion.div
        style={{ scaleY, originY: 0 }}
        className="absolute left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-primary via-primary-container to-transparent hidden lg:block -translate-x-1/2 shadow-[0_0_12px_rgba(220,20,60,0.5)]"
      />

      <div className="space-y-16">
        {experiences.map((exp, index) => {
          const Icon = getIcon(exp.icon);
          const isEven = index % 2 === 0;

          return (
            <div
              key={exp.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative ${
                isEven ? "lg:text-right" : ""
              }`}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  x: isEven ? -40 : 40,
                  filter: "blur(6px)",
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  filter: "blur(0px)",
                }}
                viewport={{
                  once: true,
                  margin: "-120px",
                }}
                transition={{
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1] as const,
                  delay: 0.15,
                }}
                className={`order-2 lg:order-1 ${
                  isEven
                    ? "lg:pr-16"
                    : "lg:pl-16 lg:col-start-2"
                }`}
              >
                <span
                  className={`font-label-mono text-label-mono px-3 py-1 border rounded-full ${
                    exp.id === "cur-explore" ||
                    exp.id === "present"
                      ? "text-primary border-primary/30"
                      : "text-secondary border-secondary/30"
                  }`}
                >
                  {exp.period}
                </span>

                <h3 className="font-headline-md text-xl uppercase mt-4 text-white">
                  {exp.title}
                </h3>

                <p className="font-label-mono text-xs text-primary/80 uppercase tracking-widest mt-1">
                  {exp.company} • {exp.type}
                </p>

                <p
                  className={`font-body-md text-on-surface-variant mt-4 max-w-lg ${
                    isEven
                      ? "lg:ml-auto lg:mr-0"
                      : "lg:ml-0 lg:mr-auto"
                  }`}
                >
                  {exp.description}
                </p>
              </motion.div>

              <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center z-10">
                <motion.div
                  initial={{
                    scale: 0.6,
                    opacity: 0,
                  }}
                  whileInView={{
                    scale: 1,
                    opacity: 1,
                  }}
                  viewport={{
                    once: true,
                    margin: "-120px",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.3,
                  }}
                  className="w-12 h-12 rounded-full bg-[#131313] border border-white/10 flex items-center justify-center crimson-glow text-primary hover:scale-115 hover:border-primary hover:shadow-[0_0_15px_rgba(220,20,60,0.4)] transition-all duration-300 cursor-pointer"
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
              </div>

              <div className="lg:hidden flex items-center gap-4 order-1">
                <div className="w-10 h-10 rounded-full bg-[#131313] border border-white/10 flex items-center justify-center text-primary">
                  <Icon className="w-4 h-4" />
                </div>

                <div className="h-px flex-1 bg-white/5" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}