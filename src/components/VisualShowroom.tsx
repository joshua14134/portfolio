import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Play, ArrowLeft, Sparkles, ExternalLink,
  Layers, Zap
} from "lucide-react";

import loginImg from "../assets/images/projects/redline_auth.jpg";
import dashboardImg from "../assets/images/projects/flowmetrics.jpg";
import saasImg from "../assets/images/projects/quantum_saas.jpg";
import carouselImg from "../assets/images/projects/teampro.jpg";
import guardianWalkImg from "../assets/images/projects/guardian_walk.jpg";
import aiChatbotImg from "../assets/images/projects/ai_chatbot.jpg";

interface Artifact {
  id: string;
  title: string;
  category: "HARDWARE" | "AI SYSTEMS" | "UI / UX";
  imgSrc: string;
  resolution: string;
  date: string;
  tech: string[];
  description: string;
  overview: string;
  highlights: string[];
  prototypeUrl: string;
  slides: string[];
  role: string;
  timeline: string;
  capabilities: string[];
  architecture: string;
  benefits: string[];
}

const ARTIFACTS: Artifact[] = [
  {
    id: "guardianwalk",
    title: "GUARDIANWALK HARDWARE",
    category: "HARDWARE",
    imgSrc: guardianWalkImg,
    resolution: "2048 x 2048 PX",
    date: "OCT 2025",
    tech: ["ESP32-CAM", "YOLOv8", "Python", "Flask", "C++", "Bluetooth", "Embedded Systems"],
    description: "AI-powered wearable navigation hardware designed to assist visually impaired individuals through real-time obstacle detection and haptic guidance.",
    overview: "GuardianWalk is a wearable assistive technology system that combines embedded hardware, computer vision, and intelligent navigation feedback into a compact glove-based platform.\n\nThe system utilizes an ESP32-CAM to capture environmental data, processes obstacles using AI-based detection models, and provides directional guidance through vibration motors and voice feedback. The goal is to improve mobility, safety, and independence for visually impaired users.",
    highlights: [
      "Real-time obstacle detection",
      "ESP32-CAM vision processing",
      "Bluetooth voice assistance",
      "Haptic navigation feedback"
    ],
    prototypeUrl: "",
    slides: [
      guardianWalkImg
    ],
    role: "Lead Embedded Systems Architect & C++ Lead",
    timeline: "3 Months (Fall 2025)",
    capabilities: [
      "Real-time obstacle detection",
      "ESP32-CAM vision processing",
      "Bluetooth voice assistance",
      "Haptic navigation feedback",
      "Wearable assistive technology"
    ],
    architecture: "ESP32-CAM\n↓\nImage Capture\n↓\nYOLOv8 Detection\n↓\nNavigation Logic\n↓\nFeedback Engine\n↓\nVibration & Voice Guidance",
    benefits: [
      "Improved user safety",
      "Real-time navigation support",
      "Increased accessibility",
      "Low-cost wearable solution"
    ]
  },
  {
    id: "ai-chatbot",
    title: "AI CHATBOT ARCHITECTURE",
    category: "AI SYSTEMS",
    imgSrc: aiChatbotImg,
    resolution: "2048 x 2048 PX",
    date: "DEC 2025",
    tech: ["Groq AI", "React", "Express", "Prisma", "MySQL", "TypeScript", "LLMs"],
    description: "Scalable conversational AI platform designed for intelligent interactions, automation, and knowledge retrieval.",
    overview: "The AI Chatbot Architecture project is a full-stack conversational AI ecosystem that combines modern LLMs, vector search, secure authentication, and real-time communication.\n\nThe platform supports intelligent responses, document understanding, contextual conversations, and future multi-model integrations while maintaining modular scalability.",
    highlights: [
      "Conversational AI",
      "Knowledge Retrieval",
      "Secure Authentication",
      "Multi-Model Integration"
    ],
    prototypeUrl: "",
    slides: [
      aiChatbotImg
    ],
    role: "Full Stack AI Developer",
    timeline: "4 Months (2026)",
    capabilities: [
      "Conversational AI",
      "Knowledge Retrieval",
      "Secure Authentication",
      "Multi-Model Integration",
      "Real-Time Responses"
    ],
    architecture: "Frontend\n↓\nAPI Gateway\n↓\nAuthentication Layer\n↓\nLLM Processing\n↓\nDatabase & Memory\n↓\nResponse Generation",
    benefits: [
      "Faster information retrieval",
      "Intelligent automation",
      "Scalable architecture",
      "Enterprise-ready foundation"
    ]
  },
  {
    id: "redline-auth",
    title: "REDLINE AUTH SYSTEM",
    category: "UI / UX",
    imgSrc: loginImg,
    resolution: "1440 x 1920 PX",
    date: "MAR 2026",
    tech: ["Figma", "Authentication", "Mobile UI", "Prototype", "UX", "Design System"],
    description: "Cybersecurity-inspired authentication experience focused on secure user access and identity verification.",
    overview: "Redline Authentication System is a mobile-first authentication design system featuring login, registration, OTP verification, password recovery, and account management flows.\n\nThe design prioritizes security, usability, accessibility, and modern visual aesthetics while maintaining a consistent experience across all authentication touchpoints.",
    highlights: [
      "Login Workflow",
      "Registration System",
      "OTP Verification",
      "Password Recovery"
    ],
    prototypeUrl: "https://www.figma.com/proto/7zKBeKzTgKaNPgsFzANC3L/LOGIN-PAGE?node-id=0-1&t=7n6T1hliKq3UpImE-1",
    slides: [
      loginImg,
      loginImg,
      loginImg
    ],
    role: "UI/UX Designer",
    timeline: "2 Weeks",
    capabilities: [
      "Login Workflow",
      "Registration System",
      "OTP Verification",
      "Password Recovery",
      "Security Dashboard"
    ],
    architecture: "Authentication\n↓\nVerification\n↓\nAuthorization\n↓\nUser Access\n↓\nAccount Security",
    benefits: [
      "Enhanced user security",
      "Intuitive authentication flow",
      "Modern mobile UX",
      "Accessibility focused"
    ]
  },
  {
    id: "flowmetrics",
    title: "FLOWMETRICS DASHBOARD",
    category: "UI / UX",
    imgSrc: dashboardImg,
    resolution: "3840 x 2160 PX",
    date: "APR 2026",
    tech: ["Figma", "Analytics", "Dashboard", "Data Visualization", "SaaS", "UI Design"],
    description: "Premium SaaS analytics dashboard built for monitoring performance metrics and business intelligence.",
    overview: "FlowMetrics is an enterprise-inspired analytics platform designed to provide clear visibility into operational performance, financial growth, user engagement, and strategic KPIs.\n\nThe interface focuses on usability, data hierarchy, and scalable dashboard experiences.",
    highlights: [
      "KPI Monitoring",
      "Revenue Analytics",
      "User Insights",
      "Performance Tracking"
    ],
    prototypeUrl: "https://www.figma.com/proto/jGYnhGgl4J4r3dItagE2iv/DASHBOARD?node-id=0-1&t=YGVYZL3JX2bWpTss-1",
    slides: [
      dashboardImg,
      dashboardImg,
      dashboardImg
    ],
    role: "Product Designer",
    timeline: "3 Weeks",
    capabilities: [
      "KPI Monitoring",
      "Revenue Analytics",
      "User Insights",
      "Performance Tracking",
      "Data Visualization"
    ],
    architecture: "Data Sources\n↓\nAnalytics Engine\n↓\nProcessing Layer\n↓\nVisualization Layer\n↓\nDashboard Interface",
    benefits: [
      "Faster decision making",
      "Better data visibility",
      "Enterprise scalability",
      "Improved reporting"
    ]
  },
  {
    id: "quantum-saas",
    title: "QUANTUM SAAS LANDING PAGE",
    category: "UI / UX",
    imgSrc: saasImg,
    resolution: "1920 x 2560 PX",
    date: "JUN 2026",
    tech: ["Figma", "Landing Page", "Responsive", "Marketing", "SaaS", "UX Design"],
    description: "Modern SaaS marketing experience designed to maximize engagement and conversion.",
    overview: "Quantum SaaS is a high-conversion landing page concept built around strong typography, product storytelling, strategic content hierarchy, and modern SaaS design principles.\n\nThe project demonstrates responsive design thinking and startup-focused marketing experiences.",
    highlights: [
      "Product Storytelling",
      "Conversion Optimization",
      "Feature Presentation",
      "Responsive Design"
    ],
    prototypeUrl: "https://www.figma.com/proto/yoBWpMhdeGKFMwiXQMSP8d/Saas-landing?node-id=0-1&t=k8azCrqElcu7HSP8-1",
    slides: [
      saasImg,
      saasImg,
      saasImg
    ],
    role: "UI Designer",
    timeline: "2 Weeks",
    capabilities: [
      "Product Storytelling",
      "Conversion Optimization",
      "Feature Presentation",
      "Responsive Design",
      "SaaS Marketing"
    ],
    architecture: "Hero Section\n↓\nFeatures\n↓\nBenefits\n↓\nPricing\n↓\nCall To Action",
    benefits: [
      "Improved conversion rates",
      "Strong visual hierarchy",
      "Startup-ready experience",
      "Modern responsive design"
    ]
  },
  {
    id: "teampro",
    title: "TEAMPRO MOBILE APP",
    category: "UI / UX",
    imgSrc: carouselImg,
    resolution: "1920 x 1080 PX",
    date: "JUL 2026",
    tech: ["Figma", "Mobile UI", "SaaS", "Product Design", "UX", "Auto Layout"],
    description: "Mobile productivity platform for project management, collaboration, and workflow optimization.",
    overview: "TeamPro is a mobile-first project management solution designed for startups, student teams, agencies, and growing organizations.\n\nThe platform enables task tracking, project monitoring, team collaboration, productivity insights, and workflow management through a streamlined mobile experience.",
    highlights: [
      "Task Management",
      "Team Collaboration",
      "Project Tracking",
      "Productivity Insights"
    ],
    prototypeUrl: "https://www.figma.com/proto/Izy8gl1YgolI4HsCRUnfgM/TEAMPRO?node-id=0-1&t=7tGjL1FjCUwAZaOF-1",
    slides: [
      carouselImg,
      carouselImg,
      carouselImg
    ],
    role: "Product Designer",
    timeline: "4 Weeks",
    capabilities: [
      "Task Management",
      "Team Collaboration",
      "Project Tracking",
      "Productivity Insights",
      "Mobile Workflow Management"
    ],
    architecture: "Authentication\n↓\nDashboard\n↓\nProjects\n↓\nTasks\n↓\nTeam Collaboration",
    benefits: [
      "Better project organization",
      "Increased productivity",
      "Improved team coordination",
      "Mobile-first accessibility"
    ]
  }
];

export default function VisualShowroom() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [activeArtifact, setActiveArtifact] = useState<Artifact | null>(null);
  const [isImgLoaded, setIsImgLoaded] = useState<boolean>(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [modalMousePos, setModalMousePos] = useState({ x: 0, y: 0 });
  const [overlayMousePos, setOverlayMousePos] = useState({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0
  });

  const [activeTab, setActiveTab] = useState<"capabilities" | "architecture" | "benefits">("capabilities");
  const [isLivePreview, setIsLivePreview] = useState<boolean>(false);
  const [isIframeLoading, setIsIframeLoading] = useState<boolean>(true);

  const rightPanelRef = useRef<HTMLDivElement>(null);

  const handleOpenLightbox = (artifact: Artifact) => {
    setIsImgLoaded(false);
    setActiveArtifact(artifact);
    setActiveTab("capabilities");
    setIsLivePreview(false);
    setIsIframeLoading(true);
  };

  const handleCloseLightbox = () => {
    setActiveArtifact(null);
    setIsImgLoaded(false);
    setIsLivePreview(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeArtifact) return;
      if (e.key === "Escape") {
        handleCloseLightbox();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeArtifact]);

  useEffect(() => {
    if (activeArtifact) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeArtifact]);

  const handleLeftPanelMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rightPanelRef.current) return;
    const rect = rightPanelRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setMousePosition({
      x: x * 15,
      y: y * 15
    });
  };

  const handleLeftPanelMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const handleModalMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setModalMousePos({ x, y });
  };

  const handleOverlayMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setOverlayMousePos({
      x: e.clientX,
      y: e.clientY
    });
  };

  const categories = ["ALL", "HARDWARE", "AI SYSTEMS", "UI / UX"];

  const filteredArtifacts = selectedCategory === "ALL"
    ? ARTIFACTS
    : ARTIFACTS.filter(a => a.category === (selectedCategory as any));

  return (
    <section id="work" className="relative min-h-screen bg-[#020202] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-white/5">
      {}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] max-w-[800px] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.03)_0%,transparent_70%)] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto mb-16 md:mb-24 space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF4D6D]/10 border border-[#FF4D6D]/20 rounded-full">
          <Sparkles className="w-3 h-3 text-[#FF4D6D]" />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF4D6D] font-bold">
            CURATED GALLERY EXHIBITION
          </span>
        </div>
        <h2 style={{ fontSize: "clamp(32px, 5vw, 64px)", letterSpacing: "-0.04em" }} className="font-display font-black uppercase text-white leading-none">
          Virtual Showroom
        </h2>
        <p className="font-sans text-sm text-neutral-400 max-w-lg mx-auto">
          Explore production-ready development systems and highly-vetted design architectures built with absolute attention to pixel detail.
        </p>

        {}
        <div className="flex flex-wrap justify-center gap-1.5 pt-4">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 font-mono text-[10px] uppercase tracking-wider rounded-full transition-colors duration-300 cursor-pointer ${
                  isActive ? "text-white font-bold" : "text-neutral-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-primary/25 border border-primary/40 rounded-full z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto"
      >
        <AnimatePresence mode="popLayout">
          {filteredArtifacts.map((artifact) => {
            return (
              <motion.div
                layout
                key={artifact.id}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ scale: 1.03, y: -8 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group relative h-[380px] md:h-[420px] lg:h-[440px] w-full flex flex-col justify-between bg-[#0a0a0a]/60 border border-white/5 rounded-2xl overflow-hidden cursor-pointer hover:border-[#FF4D6D]/40 hover:shadow-[0_15px_30px_rgba(255,77,109,0.08)] transition-all duration-300"
                onClick={() => handleOpenLightbox(artifact)}
              >
                {}
                <div className="relative h-[220px] md:h-[235px] lg:h-[245px] w-full overflow-hidden bg-black z-0">
                  <img
                    src={artifact.imgSrc}
                    alt={artifact.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-[0.45] group-hover:grayscale-0 group-hover:brightness-[0.7] group-hover:scale-105 transition-all duration-700 ease-out"
                  />

                  {}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] opacity-40 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                </div>

                {}
                <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-3 bg-[#0a0a0a]/90">
                  <div className="space-y-1.5">
                    <div style={{ color: "#FF4D6D" }} className="font-mono uppercase tracking-[0.15em] font-black text-[9px]">
                      {artifact.category}
                    </div>
                    <h3 className="font-display font-black text-sm md:text-base uppercase text-white tracking-tight group-hover:text-[#FF4D6D] transition-colors duration-300 leading-tight">
                      {artifact.title}
                    </h3>
                    <p className="font-sans text-xs text-neutral-400 line-clamp-2 md:line-clamp-3 leading-relaxed">
                      {artifact.description}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {}
                    <div className="flex flex-wrap gap-1">
                      {artifact.tech.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 font-mono text-[9px] text-white/55 bg-white/[0.04] border border-white/5 rounded-md">
                          {t}
                        </span>
                      ))}
                      {artifact.tech.length > 3 && (
                        <span className="px-2 py-0.5 font-mono text-[9px] text-white/30 bg-white/[0.02] border border-transparent rounded-md">
                          +{artifact.tech.length - 3}
                        </span>
                      )}
                    </div>

                    {}
                    <div className="w-full h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:bg-[#FF4D6D] group-hover:border-transparent group-hover:shadow-[0_0_15px_rgba(255,77,109,0.3)] text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-all duration-300">
                      View Project
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {}
      <AnimatePresence>
        {activeArtifact && (
          <motion.div
            id="showroom-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onMouseMove={handleOverlayMouseMove}
            className="fixed inset-0 z-[1000] w-screen h-screen bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 md:p-6 overflow-hidden select-none"
          >
            {}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/85 to-black/98 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[75vh] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.06)_0%,transparent_70%)] blur-[120px] pointer-events-none" />

            {}
            <motion.div
              className="absolute pointer-events-none rounded-full w-[650px] h-[650px] bg-[radial-gradient(circle,rgba(255,77,109,0.11)_0%,transparent_70%)] blur-[90px] z-0"
              animate={{
                x: overlayMousePos.x - 325,
                y: overlayMousePos.y - 325,
              }}
              transition={{
                type: "spring",
                damping: 35,
                stiffness: 110,
                mass: 0.2
              }}
            />

            <motion.div
              id="showroom-modal-container"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handleModalMouseMove}
              className="w-[95%] h-[90%] md:w-[92%] md:h-[85%] lg:w-[88vw] lg:max-w-[1440px] lg:h-[82vh] flex flex-col md:flex-row items-stretch justify-between relative bg-[#050505] rounded-[24px] md:rounded-[32px] overflow-hidden border border-white/[0.08] shadow-[0_4px_120px_rgba(255,51,85,0.08),0_40px_120px_rgba(0,0,0,0.65)] z-10"
            >
              {}
              <motion.div
                className="absolute pointer-events-none blur-[120px] opacity-55 z-0 bg-[radial-gradient(circle_350px_at_center,rgba(255,77,109,0.16),transparent_80%)] w-[700px] h-[700px] rounded-full"
                animate={{
                  x: modalMousePos.x - 350,
                  y: modalMousePos.y - 350,
                }}
                transition={{
                  type: "spring",
                  damping: 30,
                  stiffness: 110,
                  mass: 0.15
                }}
              />

              {}
              <button
                onClick={handleCloseLightbox}
                className="absolute top-6 left-6 z-[50] h-10 px-4 flex items-center gap-2 rounded-full bg-black/85 hover:bg-[#FF4D6D]/15 text-white/85 hover:text-white border border-white/10 hover:border-[#FF4D6D]/30 transition-all duration-300 cursor-pointer font-mono text-[10px] uppercase tracking-wider shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
                aria-label="Back To Showroom"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#FF4D6D]" />
                <span className="hidden sm:inline">Back To Showroom</span>
                <span className="sm:hidden">Back</span>
              </button>

              {}
              <div
                id="showroom-left-panel"
                ref={rightPanelRef}
                onMouseMove={handleLeftPanelMouseMove}
                onMouseLeave={handleLeftPanelMouseLeave}
                className="w-full md:w-[38%] flex-[38] h-[40%] md:h-full flex items-center justify-center bg-[#020202] p-4 md:p-6 lg:p-8 relative overflow-hidden order-first border-b md:border-b-0 md:border-r border-white/5 z-10 shrink-0"
              >
                {}
                {activeArtifact.prototypeUrl && (
                  <div className="absolute top-6 right-6 z-[50] bg-black/90 backdrop-blur-md border border-white/10 p-0.5 rounded-full flex items-center gap-1 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                    <button
                      onClick={() => setIsLivePreview(false)}
                      className={`h-7 px-3.5 rounded-full text-[9px] font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer border-0 ${
                        !isLivePreview
                          ? "bg-[#FF4D6D] text-white font-bold shadow-[0_0_12px_rgba(255,77,109,0.3)]"
                          : "text-neutral-400 hover:text-white bg-transparent"
                      }`}
                    >
                      Mockup
                    </button>
                    <button
                      onClick={() => {
                        setIsLivePreview(true);
                        setIsIframeLoading(true);
                      }}
                      className={`h-7 px-3.5 rounded-full text-[9px] font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer border-0 ${
                        isLivePreview
                          ? "bg-[#FF4D6D] text-white font-bold shadow-[0_0_12px_rgba(255,77,109,0.3)] animate-pulse"
                          : "text-neutral-400 hover:text-white bg-transparent"
                      }`}
                    >
                      Interactive
                    </button>
                  </div>
                )}

                {}
                <div
                  className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(255,51,85,0.03)_0%,transparent_70%)] blur-[50px] pointer-events-none transition-transform duration-300 ease-out"
                  style={{ transform: `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)` }}
                />

                {}
                <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/10 pointer-events-none" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/10 pointer-events-none" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/10 pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/10 pointer-events-none" />

                {}
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[20px] border border-white/[0.05] z-10 bg-black">

                  {isLivePreview && activeArtifact.prototypeUrl ? (
                    <div className="absolute inset-0 w-full h-full">
                      {isIframeLoading && (
                        <div className="absolute inset-0 bg-[#070707] flex flex-col items-center justify-center gap-2.5 z-20">
                          <Sparkles className="w-6 h-6 text-[#FF4D6D] animate-pulse" />
                          <div className="font-mono text-[8px] text-neutral-300 uppercase tracking-widest animate-pulse">
                            Loading Figma Simulator...
                          </div>
                        </div>
                      )}
                      <iframe
                        src={
                          activeArtifact.id === "teampro"
                            ? "https://embed.figma.com/design/Izy8gl1YgolI4HsCRUnfgM/TEAMPRO?node-id=0-1&embed-host=share"
                            : `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(activeArtifact.prototypeUrl)}`
                        }
                        allowFullScreen
                        onLoad={() => setIsIframeLoading(false)}
                        className="w-full h-full border-0 rounded-[20px] bg-[#0c0c0c]"
                        title={activeArtifact.title}
                      />
                    </div>
                  ) : (
                    <>
                      {}
                      <div className="absolute inset-0 w-full h-full p-4 md:p-6 flex items-center justify-center">
                        <AnimatePresence initial={false} mode="wait">
                          <motion.img
                            key={0}
                            src={activeArtifact.slides[0]}
                            alt={activeArtifact.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{
                              opacity: { duration: 0.25 }
                            }}
                            onLoad={() => setIsImgLoaded(true)}
                            referrerPolicy="no-referrer"
                            className="max-w-full max-h-full object-contain pointer-events-none"
                          />
                        </AnimatePresence>
                      </div>

                      {}
                      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                      <div className="absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

                      {}
                      {!isImgLoaded && (
                        <div className="absolute inset-0 bg-[#070707] flex flex-col items-center justify-center gap-2.5 z-20">
                          <Sparkles className="w-6 h-6 text-[#FF4D6D]/40 animate-pulse" />
                          <div className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest">
                            Initializing viewport...
                          </div>
                        </div>
                      )}

                      {}
                      {activeArtifact.prototypeUrl && (
                        <button
                          onClick={() => {
                            setIsLivePreview(true);
                            setIsIframeLoading(true);
                          }}
                          className="absolute top-4 left-4 z-30 inline-flex items-center gap-1.5 px-3 py-1 bg-black/75 hover:bg-[#FF4D6D] border border-white/10 hover:border-transparent rounded-full text-white/90 transition-all duration-300 cursor-pointer text-[9px] font-mono uppercase tracking-wider shadow-md focus:outline-none"
                        >
                          <Play className="w-2.5 h-2.5 text-[#FF3355] fill-current animate-pulse" />
                          Simulate Prototype
                        </button>
                      )}
                    </>
                  )}

                  {}
                  <div className="absolute bottom-4 right-4 z-30 font-mono text-[8px] text-white/40 bg-black/60 px-2 py-0.5 rounded border border-white/5 uppercase">
                     {activeArtifact.resolution}
                  </div>
                </div>
              </div>

              {}
              <div
                id="showroom-right-panel"
                className="w-full md:w-[62%] flex-[62] h-[60%] md:h-full flex flex-col justify-between bg-[#050505] relative z-20 border-t md:border-t-0 border-white/5 shrink-0"
              >
                {}
                <div className="flex-1 overflow-y-auto p-5 sm:p-6 md:p-8 lg:p-10 space-y-6 scrollbar-thin scrollbar-thumb-white/10 pt-20 md:pt-16">

                  {}
                  <div className="flex items-center justify-between gap-4">
                    <span style={{ color: "#FF4D6D" }} className="font-mono text-[10px] uppercase tracking-[0.2em] font-black">
                      {activeArtifact.category}
                    </span>
                    <span className="font-mono text-[9px] text-neutral-400 uppercase">
                      ID: SHOWROOM-{activeArtifact.id.toUpperCase()}
                    </span>
                  </div>

                  {}
                  <h3 className="font-display font-extrabold uppercase text-white tracking-tight leading-[1.1] text-lg sm:text-xl md:text-[22px] lg:text-[26px] max-w-full break-words">
                    {activeArtifact.title}
                  </h3>

                  {}
                  <div className="space-y-1">
                    <h4 className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">
                      Short Description
                    </h4>
                    <p className="font-sans text-neutral-300 text-sm leading-relaxed font-normal">
                      {activeArtifact.description}
                    </p>
                  </div>

                  {}
                  <div className="space-y-1">
                    <h4 className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">
                      Project Overview
                    </h4>
                    <p className="font-sans text-neutral-400 text-xs sm:text-sm leading-relaxed font-normal">
                      {activeArtifact.overview}
                    </p>
                  </div>

                  {}
                  <div className="space-y-3">

                    {}
                    <div className="flex gap-1 bg-white/[0.02] border border-white/5 p-1 rounded-lg">
                      {(["capabilities", "architecture", "benefits"] as const).map((tab) => {
                        const isActive = activeTab === tab;
                        const label = tab === "capabilities" ? "Core Capabilities" : tab === "architecture" ? "Architecture" : "Key Benefits";
                        return (
                          <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-1.5 rounded text-center font-mono text-[9px] uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                              isActive ? "bg-[#FF4D6D]/15 text-[#FF4D6D] border border-[#FF4D6D]/25 font-bold" : "text-neutral-400 hover:text-white"
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    {}
                    <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] min-h-[110px] flex flex-col justify-center">
                      <AnimatePresence mode="wait">
                        {activeTab === "capabilities" && (
                          <motion.div
                            key="capabilities"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-2"
                          >
                            {activeArtifact.capabilities.map((cap: string, idx: number) => (
                              <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#FF4D6D] shrink-0" />
                                <span className="leading-relaxed">{cap}</span>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {activeTab === "architecture" && (
                          <motion.div
                            key="architecture"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-2"
                          >
                            <div className="flex items-start gap-2.5 text-xs text-neutral-300 leading-relaxed">
                              <Layers className="w-4 h-4 text-[#FF4D6D] shrink-0 mt-0.5" />
                              <p>{activeArtifact.architecture}</p>
                            </div>
                          </motion.div>
                        )}

                        {activeTab === "benefits" && (
                          <motion.div
                            key="benefits"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-2"
                          >
                            {activeArtifact.benefits.map((ben: string, idx: number) => (
                              <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                                <Zap className="w-3.5 h-3.5 text-[#FF4D6D] shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{ben}</span>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {}
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {activeArtifact.tech.map((t: string, i: number) => (
                        <span
                          key={i}
                          className="inline-flex items-center justify-center h-[36px] px-[16px] text-[10px] font-mono text-white/80 bg-white/[0.03] border border-white/10 rounded-full hover:border-[#FF4D6D]/40 hover:bg-[#FF4D6D]/10 transition-all duration-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {}
                <div className="p-5 sm:p-6 md:p-8 bg-black/60 backdrop-blur-md border-t border-white/5 flex flex-col sm:flex-row gap-3">
                  {activeArtifact.prototypeUrl ? (
                    <a
                      id="btn-view-prototype"
                      href={activeArtifact.prototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-12 px-6 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF3355] to-[#FF4D6D] text-white font-mono text-[11px] font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(255,77,109,0.45)] cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {activeArtifact.category === "UI / UX" ? "View Figma Prototype" : "View Live Demo"}
                    </a>
                  ) : (
                    <div className="flex-1 h-12 px-6 flex items-center justify-center gap-2 rounded-full bg-white/[0.02] border border-white/5 text-neutral-400 font-mono text-[11px] uppercase tracking-widest select-none">
                      Mockup Asset Only
                    </div>
                  )}

                  <button
                    onClick={handleCloseLightbox}
                    className="flex-1 h-12 px-6 flex items-center justify-center gap-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#FF4D6D]/40 text-white/90 hover:text-white font-mono text-[11px] font-bold uppercase tracking-widest transition-all duration-300 hover:bg-white/[0.08] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Showroom
                  </button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
