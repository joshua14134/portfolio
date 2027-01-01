import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Github, Linkedin, Mail, MapPin, Check, Menu, X, ArrowUpRight, ArrowUp, CheckCircle2, AlertCircle, Copy, MessageCircle } from "lucide-react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate, AnimatePresence, type Variants } from "motion/react";
import { PORTFOLIO_DATA } from "./types";
import ShaderBackground from "./components/ShaderBackground";
import NavigationDock from "./components/NavigationDock";
import ModernNavbar from "./components/ModernNavbar";
import FocusSliceCarousel from "./components/FocusSliceCarousel";
import ExperienceTimeline from "./components/ExperienceTimeline";
import { getMediaBlob } from "./components/PortfolioCustomizer";
import TechTicker from "./components/TechTicker";
import AmbientBlob from "./components/AmbientBlob";
import CursorGlow from "./components/CursorGlow";
import Preloader from "./components/Preloader";
import VisualShowroom from "./components/VisualShowroom";
import joshuaPortrait from "./assets/images/profile/joshua_colaco_portrait.jpg";
import heroVideo from "./assets/videos/hero_background.mp4";
import heroPoster from "./assets/images/hero_poster.jpg";
import resumePdf from "./assets/resume/Joshua_Colaco_Resume.pdf";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const subtitleContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.012,
      delayChildren: 0.55,
    },
  },
};

const letterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: "blur(10px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const STATIC_HERO_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_HERO_QUERY = "(max-width: 767px), (hover: none)";

export default function App() {
  const [useStaticHero, setUseStaticHero] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(STATIC_HERO_QUERY).matches
  );
  const [isMobileHero, setIsMobileHero] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(MOBILE_HERO_QUERY).matches
  );
  const [heroVideoBlocked, setHeroVideoBlocked] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(STATIC_HERO_QUERY);
    const updateHeroMode = () => setUseStaticHero(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateHeroMode);
    return () => mediaQuery.removeEventListener("change", updateHeroMode);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_HERO_QUERY);
    const updateMobileHero = () => setIsMobileHero(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateMobileHero);
    return () => mediaQuery.removeEventListener("change", updateMobileHero);
  }, []);

  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.94]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const videoScale = useTransform(scrollY, [0, 800], [1, 1.15]);
  const heroY = useTransform(scrollY, [0, 500], [0, 80]);

  const heroRef = useRef<HTMLDivElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);

  const heroXSpring = useSpring(heroMouseX, { stiffness: 45, damping: 20, mass: 0.8 });
  const heroYSpring = useSpring(heroMouseY, { stiffness: 45, damping: 20, mass: 0.8 });

  const heroAmbientBg = useMotionTemplate`radial-gradient(circle 500px at ${heroXSpring}px ${heroYSpring}px, rgba(220, 20, 60, 0.16) 0%, rgba(139, 92, 246, 0.06) 35%, rgba(0, 0, 0, 0) 70%)`;

  useEffect(() => {

    if (typeof window !== "undefined") {
      heroMouseX.set(window.innerWidth / 2);
      heroMouseY.set(window.innerHeight / 2);
    }
  }, [heroMouseX, heroMouseY]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroMouseX.set(x);
    heroMouseY.set(y);
  };

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {

      if (latest > window.innerHeight * 0.8) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const delta = latest - lastScrollY.current;
      if (latest < 50) {
        setIsHeaderVisible(true);
      } else if (delta > 8) {

        setIsHeaderVisible(false);
      } else if (delta < -8) {

        setIsHeaderVisible(true);
      }
      lastScrollY.current = latest;
    });
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [activeSection, setActiveSection] = useState("hero");

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);

  const loadCustomMedia = async () => {
    try {
      const vBlob = await getMediaBlob("background-video");
      if (vBlob) {
        if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
        setCustomVideoUrl(URL.createObjectURL(vBlob));
      } else {
        setCustomVideoUrl(null);
      }

      const iBlob = await getMediaBlob("profile-picture");
      if (iBlob) {
        if (customImageUrl) URL.revokeObjectURL(customImageUrl);
        setCustomImageUrl(URL.createObjectURL(iBlob));
      } else {
        setCustomImageUrl(null);
      }
    } catch (e) {
      console.error("Failed to load custom media", e);
    }
  };

  useEffect(() => {
    loadCustomMedia();
    return () => {
      if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
      if (customImageUrl) URL.revokeObjectURL(customImageUrl);
    };
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    let isHeroInView = true;
    let disposed = false;

    const startPlayback = () => {
      if (disposed) return;
      if (video.ended) video.currentTime = 0;
      if (!video.paused) {
        setHeroVideoBlocked(false);
        return;
      }
      const attempt = video.play();
      if (attempt && typeof attempt.then === "function") {
        attempt
          .then(() => setHeroVideoBlocked(false))
          .catch(() => setHeroVideoBlocked(true));
      }
    };

    // Autoplay only when the user has not asked for reduced motion.
    const attemptPlayback = () => {
      if (useStaticHero) return;
      if (!isHeroInView || document.visibilityState !== "visible") return;
      startPlayback();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") attemptPlayback();
    };
    const handleHeroIntersection = (entries: IntersectionObserverEntry[]) => {
      isHeroInView = Boolean(entries[0]?.isIntersecting);
      if (isHeroInView) attemptPlayback();
      else video.pause();
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(handleHeroIntersection, { threshold: 0.05 })
        : null;
    if (observer && heroRef.current) observer.observe(heroRef.current);

    // iOS Low Power Mode and Android Data Saver refuse autoplay outright.
    // A real user gesture unlocks playback, so retry on the first interaction.
    const gestureEvents = ["pointerdown", "touchstart", "click", "keydown"] as const;
    const handleGesture = () => {
      startPlayback();
    };
    const gestureTarget: HTMLElement | Document = heroRef.current ?? document;
    gestureEvents.forEach((event) =>
      gestureTarget.addEventListener(event, handleGesture, { passive: true })
    );

    video.addEventListener("canplay", attemptPlayback);
    video.addEventListener("loadeddata", attemptPlayback);
    video.addEventListener("ended", attemptPlayback);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pageshow", handleVisibilityChange);
    attemptPlayback();

    return () => {
      disposed = true;
      observer?.disconnect();
      gestureEvents.forEach((event) =>
        gestureTarget.removeEventListener(event, handleGesture)
      );
      video.removeEventListener("canplay", attemptPlayback);
      video.removeEventListener("loadeddata", attemptPlayback);
      video.removeEventListener("ended", attemptPlayback);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pageshow", handleVisibilityChange);
    };
  }, [customVideoUrl, isMobileHero, useStaticHero]);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactDelivered, setContactDelivered] = useState(false);
  const [contactMailtoHref, setContactMailtoHref] = useState("");
  const [contactWhatsAppHref, setContactWhatsAppHref] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [submittedText, setSubmittedText] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(72, textareaRef.current.scrollHeight)}px`;
    }
  }, [contactMsg]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "work", "expertise", "contact"];
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const bottom = top + el.offsetHeight;

          if (scrollPos >= top && scrollPos <= bottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const faviconMap: Record<string, string> = {
      hero: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23DC143C' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'/></svg>`,
      work: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23DC143C' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='2' y='7' width='20' height='14' rx='2' ry='2'/><path d='M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'/></svg>`,
      expertise: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23DC143C' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='16 18 22 12 16 6'/><polyline points='8 6 2 12 8 18'/></svg>`,
      contact: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23DC143C' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z'/><polyline points='22,6 12,13 2,6'/></svg>`
    };

    const activeFavicon = faviconMap[activeSection] || faviconMap.hero;

    let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = activeFavicon;
  }, [activeSection]);

  const handleNavigate = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  // WhatsApp click-to-chat. On mobile this opens the WhatsApp app directly;
  // on desktop it opens WhatsApp Web / the desktop client.
  const buildWhatsAppLink = (name?: string, email?: string, message?: string) => {
    const intro = name
      ? `Hi Joshua! I'm ${name}${email ? ` (${email})` : ""} — I found your portfolio.`
      : `Hi Joshua! I found your portfolio and would like to connect.`;
    const body = message ? `${intro}\n\n${message}` : intro;
    return `https://wa.me/${PORTFOLIO_DATA.whatsapp}?text=${encodeURIComponent(body)}`;
  };

  const isNameValid = contactName.trim().length >= 2;
  const isNameError = contactName.length > 0 && !isNameValid;

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim());
  const isEmailError = contactEmail.length > 0 && !isEmailValid;

  const isMsgValid = contactMsg.trim().length >= 10;
  const isMsgError = contactMsg.length > 0 && !isMsgValid;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isNameValid || !isEmailValid || !isMsgValid || isSubmittingContact) {
      return;
    }

    setIsSubmittingContact(true);

    const currentName = contactName.trim();
    const currentEmail = contactEmail.trim();
    const currentMsg = contactMsg.trim();

    const whatsappUrl = buildWhatsAppLink(currentName, currentEmail, currentMsg);

    // Best-effort mirror to the server, which optionally forwards an email copy.
    // Never blocks or delays the WhatsApp handoff.
    void fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: currentName,
        email: currentEmail,
        text: currentMsg,
      }),
    }).catch(() => {
      /* the chat still opens even if this call fails */
    });

    setContactWhatsAppHref(whatsappUrl);
    setSubmittedName(currentName);
    setSubmittedEmail(currentEmail);
    setSubmittedText(currentMsg);
    setContactName("");
    setContactEmail("");
    setContactMsg("");
    setContactSubmitted(true);
    setIsSubmittingContact(false);

    // Hand off to WhatsApp with the message pre-filled.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-on-background selection:bg-primary selection:text-on-primary overflow-x-hidden font-sans relative">
      {}
      <ShaderBackground />
      <AmbientBlob />
      <CursorGlow />
      <Preloader fillColor="rgb(220, 20, 60)" />

      {}
      <ModernNavbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isHeaderVisible={isHeaderVisible}
        isMenuOpen={isMobileMenuOpen}
        setIsMenuOpen={setIsMobileMenuOpen}
      />

      {}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            id="site-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-120 bg-black/95 w-full min-h-screen backdrop-blur-[45px] flex flex-col justify-between p-6 sm:p-10 md:p-16 select-none overflow-y-auto overscroll-contain"
            style={{ minHeight: "100svh" }}
          >
            {}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none opacity-30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vh] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.12)_0%,transparent_70%)] blur-[100px] pointer-events-none z-0" />

            {}
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto z-10 pt-4">
              <span className="font-display font-black text-xl md:text-2xl uppercase tracking-tighter text-white">
                EXPLORE JOSHUA
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-13 h-13 flex items-center justify-center text-white/70 hover:text-[#FF3355] hover:scale-110 transition-all duration-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF3355]/40 rounded-full cursor-pointer hover:rotate-90"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {}
            <div className="flex flex-col items-center justify-center space-y-4 md:space-y-6 text-center z-10 my-auto">
              {[
                { label: "Home", id: "hero", num: "01" },
                { label: "Chronicles", id: "work", num: "02" },
                { label: "Ecosystem", id: "expertise", num: "03" },
                { label: "Connect", id: "contact", num: "04" }
              ].map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, type: "spring", stiffness: 200, damping: 20 }}
                >
                  <button
                    onClick={() => handleNavigate(item.id)}
                    className="group relative flex items-center justify-center gap-4 bg-transparent border-0 cursor-pointer font-display uppercase select-none tracking-tighter text-white/40 hover:text-white transition-all duration-300"
                    style={{ fontSize: "clamp(40px, 8vw, 110px)", fontWeight: 900, lineHeight: "1.1" }}
                  >
                    <span className="font-mono text-xs md:text-sm text-[#FF4D6D] group-hover:translate-x-1 transition-transform absolute -left-8 md:-left-16 top-1/2 -translate-y-1/2 select-none font-bold">
                      {item.num}
                    </span>
                    <span className="group-hover:translate-x-2 transition-transform duration-300 group-hover:drop-shadow-[0_0_15px_rgba(255,77,109,0.35)]">
                      {item.label}
                    </span>
                  </button>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, type: "spring", stiffness: 200, damping: 20 }}
                className="pt-4"
              >
                <a
                  href={resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-primary text-[#000000] hover:bg-white font-mono text-[9px] uppercase tracking-widest font-black transition-all flex items-center gap-1.5 cursor-pointer decoration-none shadow-[0_4px_14px_rgba(255,179,179,0.35)] border border-white/10"
                  style={{ color: "#000000" }}
                >
                  <span>View Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-95 stroke-3" />
                </a>
              </motion.div>
            </div>

            {}
            <div className="w-full max-w-7xl mx-auto z-10 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-8 text-center md:text-left">
              <div className="flex flex-col gap-1 items-center md:items-start">
                <div className="text-xs font-mono text-white/80 uppercase tracking-widest font-black">
                  &copy; {new Date().getFullYear()} JOSHUA COLACO
                </div>
                <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                  Creative Developer
                </div>
              </div>

              {}
              <div className="flex items-center gap-4 text-white/60">
                <a
                  href={PORTFOLIO_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-[#FF4D6D]/40 hover:text-[#FF4D6D] transition-all cursor-pointer shadow-md"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-[#FF4D6D]/40 hover:text-[#FF4D6D] transition-all cursor-pointer shadow-md"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-[#FF4D6D]/40 hover:text-[#FF4D6D] transition-all cursor-pointer shadow-md"
                  aria-label="Email Joshua"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {}

      {}
      <header
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden"
        style={{ height: "100svh" }}
        id="hero"
      >
        <motion.div style={{ scale: videoScale }} className="absolute inset-0 z-0 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 35%, rgba(123, 24, 48, 0.34) 0%, transparent 56%), radial-gradient(ellipse at 78% 66%, rgba(45, 62, 112, 0.18) 0%, transparent 45%), linear-gradient(145deg, #080808 0%, #171012 52%, #050505 100%)",
            }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-[#050505]/40 via-[#050505]/80 to-[#050505] z-10" />

          {}
          <div className="absolute inset-0 bg-linear-to-tr from-violet-600/30 via-orange-500/15 to-cyan-500/30 mix-blend-color saturate-200 z-10" />
          <div className="absolute inset-0 bg-linear-to-b from-blue-900/30 via-transparent to-[#050505] mix-blend-screen z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,0,0.15)_0%,transparent_60%)] z-10 animate-pulse" style={{ animationDuration: "8s" }} />

          {}
          <video
            ref={(el) => {
              heroVideoRef.current = el;
              if (el) {
                // These must be set before the browser starts loading,
                // otherwise iOS Safari and Android Chrome refuse to autoplay.
                el.muted = true;
                el.defaultMuted = true;
                el.playsInline = true;
                el.setAttribute("playsinline", "");
                el.setAttribute("webkit-playsinline", "");
              }
            }}
            key={customVideoUrl || heroVideo || "default-video"}
            autoPlay={!useStaticHero}
            loop
            muted
            playsInline
            preload="auto"
            poster={heroPoster}
            disablePictureInPicture
            controls={false}
            aria-hidden="true"
            className="w-full h-full object-cover saturate-150 brightness-75 opacity-90"
          >
            <source
              src={customVideoUrl || heroVideo}
              type="video/mp4"
            />
          </video>

          {}
          {(heroVideoBlocked || useStaticHero) && (
            <button
              type="button"
              onClick={() => {
                const v = heroVideoRef.current;
                if (!v) return;
                v.play()
                  .then(() => setHeroVideoBlocked(false))
                  .catch(() => setHeroVideoBlocked(true));
              }}
              className="absolute bottom-24 right-4 sm:bottom-28 sm:right-8 z-30 flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-4 py-2 font-mono text-[9px] font-bold uppercase tracking-widest text-white backdrop-blur-md transition-colors hover:border-primary hover:text-primary cursor-pointer"
              aria-label="Play background video"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[8px] text-black">
                &#9654;
              </span>
              Tap to play
            </button>
          )}
        </motion.div>

        {}
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none mix-blend-screen overflow-hidden"
          style={{ background: heroAmbientBg }}
        />

        {}
        <motion.div style={{ scale: heroScale, opacity: heroOpacity, y: heroY }} className="relative z-20 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-center items-center text-center pointer-events-none select-none">
          <div className="space-y-4">
            <motion.h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter leading-none text-white mix-blend-difference uppercase select-all block"
              variants={heroContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {"JOSHUA COLACO".split(" ").map((word, wordIdx) => (
                <span key={wordIdx} className="inline-block whitespace-nowrap">
                  {word.split("").map((char, charIdx) => (
                    <motion.span
                      key={charIdx}
                      variants={letterVariants}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                  {wordIdx < 1 && (
                    <motion.span variants={letterVariants} className="inline-block">
                      {"\u00A0"}
                    </motion.span>
                  )}
                </span>
              ))}
            </motion.h1>
            <motion.p
              className="font-mono text-[10px] sm:text-xs md:text-sm text-primary uppercase tracking-[0.2em] opacity-90 max-w-5xl mx-auto leading-relaxed block px-4"
              variants={subtitleContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {"Data Analyst · Full-Stack Developer · Software Engineer · Embedded Systems Enthusiast".split(" ").map((word, wordIdx, wordsArray) => (
                <span key={wordIdx} className="inline-block whitespace-nowrap">
                  {word.split("").map((char, charIdx) => (
                    <motion.span
                      key={charIdx}
                      variants={letterVariants}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                  {wordIdx < wordsArray.length - 1 && (
                    <motion.span variants={letterVariants} className="inline-block">
                      {"\u00A0"}
                    </motion.span>
                  )}
                </span>
              ))}
            </motion.p>

          </div>
        </motion.div>

        {}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20">
          <div className="w-px h-12 bg-linear-to-b from-primary to-transparent animate-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-on-surface-variant opacity-75">
            Explore My Orbit
          </span>
        </div>
      </header>

      {}
      <TechTicker />

      {}
      <section className="px-4 sm:px-6 py-10 md:py-16 max-w-7xl mx-auto relative z-10 overflow-hidden reveal" id="about">
        {}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-200 h-125 rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.05)_0%,transparent_70%)] blur-[100px] pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative group reveal"
          >
            {}
            <div className="absolute -inset-1.5 bg-linear-to-r from-primary-container via-[#ff5e00] to-[#00f2fe] rounded-2xl blur-md opacity-45 group-hover:opacity-85 transition duration-1000 group-hover:duration-300 -z-10 animate-[pulse_4s_ease-in-out_infinite]" />
            <div className="aspect-4/5 w-full glass-card overflow-hidden rounded-2xl border border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.9)] relative z-10">
              <img
                alt="Portrait of Joshua Colaco"
                className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100 grayscale group-hover:grayscale-0"
                src={customImageUrl || joshuaPortrait}
                referrerPolicy="no-referrer"
              />
            </div>
            {}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-20 group-hover:bg-primary/35 transition-all duration-700" />
          </motion.div>

          {}
          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-7 flex flex-col justify-start"
          >
            {}
            <div className="flex flex-col gap-2.25">
              <blockquote className="font-serif italic text-[24px] sm:text-[30px] lg:text-[36px] text-white/95 leading-[1.3] tracking-normal max-w-xl">
                "I engineer intelligent systems, <span className="not-italic font-sans font-bold bg-linear-to-r from-primary to-primary/90 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,179,179,0.25)]">scalable platforms</span>, and <span className="not-italic font-sans font-bold bg-linear-to-r from-secondary to-secondary/90 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,183,123,0.25)]">immersive experiences</span> that turn ambitious ideas into reality."
              </blockquote>
            </div>

            {}
            <div className="w-full h-px bg-linear-to-r from-primary-container/20 to-transparent mt-3 mb-3" />

            {}
            <div className="flex flex-col">
              <h3 className="font-display text-[16px] sm:text-[20px] font-black uppercase tracking-tight text-white mb-3.75 leading-none">
                THE MANIFESTO
              </h3>

              <div className="space-y-3 text-on-surface-variant font-sans text-[13px] sm:text-[14px] leading-[1.6] font-normal max-w-135">
                <p>
                  I build intelligent software, AI-powered systems, and immersive digital experiences that blend innovation with real-world impact.
                </p>
                <p>
                  Working across Artificial Intelligence, Full-Stack Development, Embedded Systems, Computer Vision, and Virtual Reality, I focus on creating scalable, user-centered technology.
                </p>
                <p>
                  For me, engineering is the process of turning complex ideas into meaningful products.
                </p>
              </div>
            </div>

            {}
            <div className="flex flex-wrap gap-6 sm:gap-10 pt-4 border-t border-white/5 mt-6">
              <div className="space-y-0.5">
                <div className="font-display text-2xl sm:text-3xl font-black text-primary leading-none">
                  {PORTFOLIO_DATA.stats.projectsCount.toString().padStart(2, "0")}
                </div>
                <div className="font-mono text-[7.5px] text-on-surface-variant uppercase tracking-widest">
                  Featured Projects
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="font-display text-2xl sm:text-3xl font-black text-secondary leading-none">
                  {PORTFOLIO_DATA.stats.liveSitesCount.toString().padStart(2, "0")}
                </div>
                <div className="font-mono text-[7.5px] text-on-surface-variant uppercase tracking-widest">
                  Live Sites
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {}
      <section className="px-4 sm:px-6 py-16 md:py-24 max-w-7xl mx-auto relative z-10 reveal" id="work">
        <FocusSliceCarousel projects={PORTFOLIO_DATA.projects} />
      </section>

      {}
      <section className="py-16 md:py-24 relative z-10 bg-[#0e0e0e]/40 border-y border-white/5">
        <div className="px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-2">
            <span className="font-mono text-[10px] text-secondary uppercase tracking-[0.2em]">My Professional Timeline</span>
            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">Career Journey</h2>
          </div>
          <ExperienceTimeline experiences={PORTFOLIO_DATA.experiences} />
        </div>
      </section>

      {}
      <section className="px-4 sm:px-6 py-16 md:py-24 max-w-7xl mx-auto relative z-10 font-sans" id="expertise">
        <div className="text-center mb-12 md:mb-20 space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">Tech Ecosystem</h2>
          <p className="font-sans text-base text-on-surface-variant max-w-xl mx-auto">
            Joshua's technical toolkit for building end-to-end intelligent systems, merging high-performance backend pipelines with responsive client architectures — now extended with data analytics in Google BigQuery, Excel and Alteryx.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {PORTFOLIO_DATA.skills.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 35, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
              whileHover={{
                y: -6,
                borderColor: "rgba(220, 20, 60, 0.4)",
                boxShadow: "0 10px 30px -10px rgba(220, 20, 60, 0.15)",
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="glass-card p-4 sm:p-6 rounded-xl border border-white/5 flex flex-col justify-between cursor-pointer"
            >
              <div className="mb-6 text-primary flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase opacity-50 font-bold">STACK {String(idx + 1).padStart(2, "0")}</span>
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              </div>
              <div className="space-y-2">
                <h5 className="font-mono text-[10px] uppercase text-on-surface-variant tracking-widest opacity-60">
                  {group.title}
                </h5>
                <p className="text-sm font-bold text-white leading-relaxed">
                  {group.skills}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Subtle, animated horizontal line divider between Tech Ecosystem and Visual Showroom */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 relative z-10">
        <div className="relative flex items-center justify-center">
          <motion.div
            className="w-full h-px bg-linear-to-r from-transparent via-primary-container/35 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0.5 }}
          />
          <motion.div
            className="absolute w-2 h-2 rounded-full bg-primary-container blur-[1px]"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          />
          {/* Subtle pulse ring around the center dot */}
          <motion.div
            className="absolute w-4 h-4 rounded-full border border-primary-container/40"
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: [0.5, 1.8], opacity: [0, 0.8, 0] }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2.2, delay: 1, repeat: Infinity, repeatDelay: 1 }}
          />
        </div>
      </div>

      {/* Creative Artifacts Concept Illustration Gallery */}
      <VisualShowroom />

      {/* Interactive underlined Contact Form Section */}
      <section className="pt-24 pb-36 md:py-32 px-4 sm:px-6 max-w-7xl mx-auto relative z-10" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column - Contact Form (60%) */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none text-white">
                LET'S CONNECT
              </h2>
              <p className="font-sans text-sm sm:text-base text-neutral-400 max-w-lg leading-relaxed">
                Have an exciting project in mind, or looking to bring full-stack or data analytics expertise to your organization? Drop a message — it opens straight into a WhatsApp chat with me.
              </p>
            </div>

            {contactSubmitted ? (
              <div className="p-8 border border-primary/20 bg-primary/5 rounded-2xl space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold uppercase text-white tracking-wider text-base">
                      WhatsApp Chat Opened
                    </h5>
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest block">
                      Chatting with {PORTFOLIO_DATA.phone}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-neutral-300 leading-relaxed">
                  Thanks, <span className="text-primary font-bold font-mono">{submittedName}</span>! WhatsApp should
                  have opened in a new tab with your message already written out — just hit send to start the chat
                  with Joshua on <span className="text-white font-mono">{PORTFOLIO_DATA.phone}</span>.
                </p>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  Nothing opened? Some browsers block pop-ups. Use the button below — the same message is ready to go.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={contactWhatsAppHref || buildWhatsAppLink(submittedName, submittedEmail, submittedText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#25D366] text-black hover:bg-white font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 flex items-center gap-2 decoration-none cursor-pointer shadow-[0_4px_14px_rgba(37,211,102,0.3)]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Open WhatsApp
                  </a>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `Hi Joshua! I'm ${submittedName} (${submittedEmail}) — I found your portfolio.\n\n${submittedText}`
                      );
                      setCopiedEmail(true);
                      setTimeout(() => setCopiedEmail(false), 3000);
                    }}
                    className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied to Clipboard!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-neutral-400" /> Copy Message
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactDelivered(false);
                    }}
                    className="text-xs text-primary-container hover:text-[#ff5e00] font-mono uppercase tracking-wider bg-transparent border-0 cursor-pointer transition-colors duration-300 flex items-center gap-1"
                  >
                    Send another message &rarr;
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-8 relative">
                {}
                {isSubmittingContact && (
                  <div className="absolute -inset-4 bg-[#050505]/90 backdrop-blur-md rounded-2xl p-6 flex flex-col justify-center space-y-6 z-20 border border-primary/30 shadow-[0_0_30px_rgba(220,20,60,0.2)] animate-in fade-in duration-300">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
                      <span className="font-mono text-xs text-primary font-bold uppercase tracking-widest animate-pulse">
                        Routing Transmission...
                      </span>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="h-2.5 w-1/4 bg-white/10 rounded animate-pulse" />
                        <div className="h-8 w-full bg-white/5 rounded border-b border-primary/30 animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-2.5 w-1/3 bg-white/10 rounded animate-pulse" />
                        <div className="h-8 w-full bg-white/5 rounded border-b border-primary/30 animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-2.5 w-1/2 bg-white/10 rounded animate-pulse" />
                        <div className="h-16 w-full bg-white/5 rounded border-b border-primary/30 animate-pulse" />
                      </div>
                    </div>
                    <div className="h-10 w-36 bg-primary/20 rounded-full animate-pulse flex items-center justify-center">
                      <span className="font-mono text-[9px] text-primary uppercase tracking-widest font-bold">Sending...</span>
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  {}
                  <div className="relative">
                    <input
                      type="text"
                      required
                      disabled={isSubmittingContact}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="YOUR NAME"
                      className={`w-full bg-transparent border-0 border-b py-3 pl-0 pr-8 font-mono text-xs focus:ring-0 transition-colors text-white placeholder-neutral-500 disabled:opacity-50 ${
                        isNameError
                          ? "border-rose-500 focus:border-rose-500"
                          : isNameValid
                          ? "border-emerald-500/60 focus:border-emerald-400"
                          : "border-white/10 focus:border-primary"
                      }`}
                    />
                    <div className="absolute right-0 top-3 flex items-center pointer-events-none">
                      <AnimatePresence mode="wait">
                        {isNameValid && (
                          <motion.div
                            key="name-success"
                            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          </motion.div>
                        )}
                        {isNameError && (
                          <motion.div
                            key="name-error"
                            initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <AlertCircle className="w-4 h-4 text-rose-500" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {isNameError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-mono text-[9px] text-rose-400 mt-1"
                      >
                        Name must be at least 2 characters.
                      </motion.p>
                    )}
                  </div>

                  {}
                  <div className="relative">
                    <input
                      type="email"
                      required
                      disabled={isSubmittingContact}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="EMAIL ADDRESS"
                      className={`w-full bg-transparent border-0 border-b py-3 pl-0 pr-8 font-mono text-xs focus:ring-0 transition-colors text-white placeholder-neutral-500 disabled:opacity-50 ${
                        isEmailError
                          ? "border-rose-500 focus:border-rose-500"
                          : isEmailValid
                          ? "border-emerald-500/60 focus:border-emerald-400"
                          : "border-white/10 focus:border-primary"
                      }`}
                    />
                    <div className="absolute right-0 top-3 flex items-center pointer-events-none">
                      <AnimatePresence mode="wait">
                        {isEmailValid && (
                          <motion.div
                            key="email-success"
                            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          </motion.div>
                        )}
                        {isEmailError && (
                          <motion.div
                            key="email-error"
                            initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <AlertCircle className="w-4 h-4 text-rose-500" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {isEmailError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-mono text-[9px] text-rose-400 mt-1"
                      >
                        Please enter a valid email address.
                      </motion.p>
                    )}
                  </div>

                  {}
                  <div className="relative">
                    <textarea
                      ref={textareaRef}
                      required
                      rows={3}
                      disabled={isSubmittingContact}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="HOW CAN I HELP?"
                      className={`w-full bg-transparent border-0 border-b py-3 pl-0 pr-8 font-mono text-xs focus:ring-0 transition-colors text-white resize-none placeholder-neutral-500 disabled:opacity-50 overflow-hidden ${
                        isMsgError
                          ? "border-rose-500 focus:border-rose-500"
                          : isMsgValid
                          ? "border-emerald-500/60 focus:border-emerald-400"
                          : "border-white/10 focus:border-primary"
                      }`}
                    />
                    <div className="absolute right-0 top-3 flex items-center pointer-events-none">
                      <AnimatePresence mode="wait">
                        {isMsgValid && (
                          <motion.div
                            key="msg-success"
                            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          </motion.div>
                        )}
                        {isMsgError && (
                          <motion.div
                            key="msg-error"
                            initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <AlertCircle className="w-4 h-4 text-rose-500" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {isMsgError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-mono text-[9px] text-rose-400 mt-1"
                      >
                        Message must be at least 10 characters.
                      </motion.p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingContact || !isNameValid || !isEmailValid || !isMsgValid}
                  className="h-12 px-8 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-mono font-bold uppercase tracking-widest text-[10px] rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.45)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {!isSubmittingContact && <MessageCircle className="w-3.5 h-3.5" />}
                  {isSubmittingContact ? "Opening WhatsApp..." : "Send on WhatsApp"}
                </button>
              </form>
            )}
          </div>

          {}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:pt-16">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/5 space-y-6 relative overflow-hidden group">
              {}
              <div className="absolute -right-20 -bottom-20 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500" />

              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight">
                  Contact Info
                </h3>
              </div>

              <div className="divide-y divide-white/5">
                {}
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="py-4 flex items-center justify-between group/item transition-colors hover:bg-white/1"
                >
                  <div className="space-y-0.5 min-w-0 pr-4">
                    <span className="font-mono text-[9px] text-primary uppercase tracking-wider block">Email</span>
                    <span className="text-sm sm:text-base font-bold uppercase text-white group-hover/item:text-primary transition-colors block break-all">
                      {PORTFOLIO_DATA.email}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover/item:border-primary group-hover/item:text-primary transition-all duration-300 shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </a>

                {}
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between group/item transition-colors hover:bg-white/1"
                >
                  <div className="space-y-0.5 min-w-0 pr-4">
                    <span className="font-mono text-[9px] text-[#25D366] uppercase tracking-wider block">
                      WhatsApp
                    </span>
                    <span className="text-base sm:text-lg font-bold uppercase text-white group-hover/item:text-[#25D366] transition-colors block whitespace-nowrap">
                      {PORTFOLIO_DATA.phone}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover/item:bg-[#25D366] group-hover/item:text-black group-hover/item:border-[#25D366] transition-all duration-300 shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                </a>

                {}
                {PORTFOLIO_DATA.phone && (
                  <a
                    href={`tel:${PORTFOLIO_DATA.phone}`}
                    className="py-4 flex items-center justify-between group/item transition-colors hover:bg-white/1"
                  >
                    <div className="space-y-0.5 min-w-0 pr-4">
                      <span className="font-mono text-[9px] text-primary uppercase tracking-wider block">Phone</span>
                      <span className="text-base sm:text-lg font-bold uppercase text-white group-hover/item:text-primary transition-colors block whitespace-nowrap">
                        {PORTFOLIO_DATA.phone}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover/item:border-primary group-hover/item:text-primary transition-all duration-300 shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </a>
                )}

                {}
                <div className="py-4 flex items-center justify-between gap-3">
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <span className="text-sm sm:text-lg font-bold uppercase text-white/90 block wrap-break-word">
                      {PORTFOLIO_DATA.location}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-neutral-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {}
            <div className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-sm font-bold text-white uppercase tracking-tight whitespace-nowrap shrink-0">Digital Presence</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#25D366]/15 hover:bg-[#25D366] border border-[#25D366]/40 hover:border-[#25D366] rounded-xl text-xs font-bold uppercase text-[#25D366] hover:text-black transition-all duration-200 flex items-center gap-1.5 group"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href={PORTFOLIO_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-white/2 hover:bg-white/6 border border-white/10 hover:border-white/20 rounded-xl text-xs font-bold uppercase text-white transition-all duration-200 flex items-center gap-1.5 group"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href={PORTFOLIO_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-white/2 hover:bg-white/6 border border-white/10 hover:border-white/20 rounded-xl text-xs font-bold uppercase text-white transition-all duration-200 flex items-center gap-1.5 group"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <footer className="w-full px-4 sm:px-6 pt-12 pb-28 md:pt-16 md:pb-24 border-t border-white/5 bg-[#050505]/80 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="font-display font-black text-2xl uppercase tracking-tighter text-primary">
            JOSHUA COLACO
          </div>
          <div className="flex flex-wrap gap-8 text-xs font-mono">
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors uppercase flex items-center gap-1 group/footer-resume"
            >
              <span>View Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-primary group-hover/footer-resume:translate-x-0.5 group-hover/footer-resume:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 flex flex-col sm:flex-row justify-between text-[10px] font-mono text-on-surface-variant/40 uppercase tracking-widest gap-4">
          <p>© {new Date().getFullYear()} JOSHUA COLACO. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      {}
      <NavigationDock
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isMenuOpen={isMobileMenuOpen}
      />

      {}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="back-to-top"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed right-4 sm:right-6 md:right-8 z-80 glass-card p-3 rounded-full border border-white/10 hover:border-primary/50 text-white hover:text-primary transition-colors duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.5)] cursor-pointer flex items-center justify-center group"
            style={{ bottom: useStaticHero ? "calc(6rem + env(safe-area-inset-bottom))" : "2rem" }}
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}