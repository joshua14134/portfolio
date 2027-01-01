import empathyFoundationImg from "./assets/images/projects/empathy_foundation.jpg";
import speedDetectorImg from "./assets/images/projects/speed_detector_arduino.jpg";
import supercarStoreImg from "./assets/images/projects/supercar_php_store.jpg";
import ic741TesterImg from "./assets/images/projects/ic741_tester.jpg";
import goaLuxeImg from "./assets/images/projects/goa_luxe.jpg";
import aiChatbotImg from "./assets/images/projects/ai_chatbot_interface.jpg";
import colacoHutImg from "./assets/images/projects/colaco_hut.jpg";
import ourPeopleImg from "./assets/images/projects/ourpeople.jpg";
import vrCarImg from "./assets/images/projects/vr_car_customization.jpg";
import guardianWalkImg from "./assets/images/projects/guardian_walk_device.jpg";
import styleIqShopifyImg from "./assets/images/projects/styleiq_shopify_theme.jpg";
import mogachiRuchImg from "./assets/images/projects/mogachi_ruch_shopify_theme.jpg";

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  stack: string[];
  image: string;
  description: string;
  link: string;
  github?: string;
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  icon: string;
  color: "primary" | "secondary" | "tertiary";
  type: string;
}

export interface EducationEntry {
  degree: string;
  period: string;
  institution: string;
  details: string;
  status: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  icon: string;
  type: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  skills: string[];
  description: string;
}

export interface VisitorMessage {
  id: string;
  name: string;
  email: string;
  text: string;
  date: string;
}

export const PORTFOLIO_DATA = {
  aboutText: "Completed a B.E. in Electronics & Computer Engineering at Padre Conceicao College of Engineering (PCCE), graduating in 2026. My core philosophy is architectural clarity: merging hardware sensors (like ESP32 and YOLO modules) with state-of-the-art server components and robust backend architectures. Alongside that, I work as a Data Analyst Intern at Surya Fintech, segmenting banking customer data across Asia and the Middle East with Google BigQuery, Excel and Alteryx.",
  stats: {
    projectsCount: 12,
    liveSitesCount: 5,
  },
  github: "https://github.com/joshua14134",
  linkedin: "https://www.linkedin.com/in/joshua-colaco-b8927325a/",
  email: "joshuacolaco321@gmail.com",
  phone: "+918421009736",
  // Digits only, with country code, no "+" or spaces — used for wa.me links.
  whatsapp: "918421009736",
  location: "Velim, Salcete, Goa, India",
  education: [
    {
  degree: "Bachelor of Engineering (B.E.) in Electronics and Computer Engineering",
  period: "2022 — 2026",
  institution: "Padre Conceicao College of Engineering (PCCE), Verna",
  details: "Electronics and Computer Engineering, with a focus on computer architecture, embedded systems, software development, and machine learning.",
  status: "Graduated"
},
    {
      degree: "Higher Secondary School Certificate (HSSC) — Science",
      period: "2022",
      institution: "Rosary Higher Secondary School",
      details: "Completed the science stream curriculum in Physics, Chemistry, Mathematics and Computer Science.",
      status: "Completed"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      period: "2020",
      institution: "Perpetual Succour Convent High School",
      details: "Completed secondary schooling with a science and mathematics focus.",
      status: "Completed"
    }
  ],
  projects: [
    {
      id: "empathy-foundation",
      index: "01",
      title: "Empathy Foundation UK",
      category: "Client Website / Charity",
      stack: ["React", "Vite", "Tailwind CSS", "Supabase", "Vercel"],
      image: empathyFoundationImg,
      description: "Live website for Empathy Foundation UK, a grassroots women's support charity — support information, events, gallery and contact — with an owner dashboard to publish, edit and feature events and manage gallery photos, plus a serverless contact form with spam protection.",
      link: "https://www.empathyfoundation.org.uk/",
      github: "",
    },
    {
      id: "goa-luxe",
      index: "02",
      title: "Goa Luxe",
      category: "Full Stack Web Application",
      stack: ["React", "TypeScript", "Express", "Prisma", "MySQL", "Gemini AI"],
      image: goaLuxeImg,
      description: "Premium luxury car rental platform featuring secure authentication, online booking, dynamic travel recommendations, fleet management, and customer dashboards.",
      link: "https://goa-luxe-car-rental.vercel.app/",
      github: "https://github.com/joshua14134/goa-luxe-car-rental",
    },
    {
      id: "ai-chatbot",
      index: "03",
      title: "AI Chatbot Platform",
      category: "AI Systems",
      stack: ["React", "FastAPI", "MySQL", "Prisma", "Groq AI", "LLMs"],
      image: aiChatbotImg,
      description: "Enterprise AI Assistant with secure user authentication, scalable backend architecture, and persistent conversation logs.",
      link: "https://ai-chatbot-platform-zeta.vercel.app/",
      github: "https://github.com/joshua14134/ai-chatbot-platform",
    },
    {
      id: "colaco-hut",
      index: "04",
      title: "The Colaco Hut",
      category: "Full Stack Web Application",
      stack: ["React", "TypeScript", "Express", "Prisma", "MySQL"],
      image: colacoHutImg,
      description: "Complete restaurant ecosystem including reservations, menu management, and real-time business analytics.",
      link: "https://the-colaco-hut.vercel.app/",
      github: "https://github.com/joshua14134/the-colaco-hut",
    },
    {
      id: "ourpeople",
      index: "05",
      title: "OurPeople",
      category: "Web Platform",
      stack: ["React", "TypeScript", "Node.js", "Express", "Database Systems"],
      image: ourPeopleImg,
      description: "Community & Organization Platform designed with fluid micro-interactions and optimized layouts.",
      link: "https://ourpeople-omega.vercel.app/",
      github: "https://github.com/joshua14134/ourpeople",
    },
    {
      id: "vr-studio",
      index: "06",
      title: "VR Car Customization",
      category: "VR / Unity",
      stack: ["Unity", "C#", "XR Toolkit", "VR Interaction", "3D Design"],
      image: vrCarImg,
      description: "Immersive VR Design Studio offering an interactive environment for real-time high-fidelity vehicle design and exploration.",
      link: "",
      github: "https://github.com/joshua14134/vr-car-customization",
    },
    {
      id: "guardian-walk",
      index: "07",
      title: "GuardianWalk",
      category: "Hardware / AI",
      stack: ["ESP32-CAM", "C++", "Python", "YOLOv8", "Flask", "Haptic Feedback"],
      image: guardianWalkImg,
      description: "Wearable navigation system that pairs ESP32-CAM and YOLOv8 obstacle detection with directional vibration alerts and Bluetooth voice guidance.",
      link: "",
      github: "https://github.com/joshua14134/GuardianWalk",
    },
    {
      id: "styleiq-shopify-theme",
      index: "08",
      title: "STYLEIQ",
      category: "Shopify / Fashion E-Commerce",
      stack: ["Shopify Liquid", "JavaScript", "CSS", "JSON", "Responsive UX"],
      image: styleIqShopifyImg,
      description: "Luxury fashion Shopify theme with editorial layouts, responsive navigation, curated collections, product cards, and newsletter signup.",
      link: "",
      github: "https://github.com/joshua14134/styleiq-shopify-theme",
    },
    {
      id: "mogachi-ruch-shopify-theme",
      index: "09",
      title: "Mogachi Ruch",
      category: "Shopify / Food E-Commerce",
      stack: ["Shopify Liquid", "JavaScript", "CSS", "JSON", "Brand Design"],
      image: mogachiRuchImg,
      description: "Goan-inspired food storefront theme that blends regional storytelling, product collections, and a responsive shopping experience.",
      link: "",
      github: "https://github.com/joshua14134/mogachi-ruch-shopify-theme",
    },
    {
      id: "speed-detector",
      index: "10",
      title: "Speed Detector",
      category: "Hardware / Arduino",
      stack: ["Arduino Uno", "C++", "IR Sensors", "16x2 LCD", "Embedded Systems"],
      image: speedDetectorImg,
      description: "Arduino-based vehicle speed detection system using dual IR sensors and a 16x2 LCD display. Measures the speed of moving vehicles in real time and triggers a visual warning when the speed exceeds a predefined limit.",
      link: "",
      github: "https://github.com/joshua14134/Speed-Detector-using-Arduino",
    },
    {
      id: "supercar-store",
      index: "11",
      title: "The Super Wheel",
      category: "Full Stack E-Commerce",
      stack: ["PHP", "MySQL", "HTML5", "CSS", "JavaScript"],
      image: supercarStoreImg,
      description: "Full-stack supercar and automotive accessories e-commerce platform with user authentication, product browsing, cart and checkout, plus a full admin dashboard for adding, editing and deleting inventory.",
      link: "",
      github: "https://github.com/joshua14134/SUPERCAR-AND-PARTS-SELLING-WEBSITE-USING-HTML-CSS-JAVA-PHP",
    },
    {
      id: "ic741-tester",
      index: "12",
      title: "IC741 Op-Amp Tester",
      category: "Electronics / Circuit Design",
      stack: ["Analog Electronics", "IC741", "Breadboard Prototyping", "Circuit Design"],
      image: ic741TesterImg,
      description: "Compact test circuit built to verify whether an IC741 operational amplifier is functioning correctly, using passive components, diodes and an LED indicator for a quick pass/fail read on a breadboard.",
      link: "",
      github: "https://github.com/joshua14134/Operational-Amplifier-IC741-Tester",
    },
  ],
  experiences: [
    {
      id: "surya-fintech",
      title: "Data Analyst Intern",
      company: "Surya Fintech — Client: HSBC Bank",
      period: "Dec 2026 — Present",
      description: "Segmenting customer data across Asia and the Middle East to identify premium and other target audiences. Analysing large datasets using Google BigQuery and Excel to support audience segmentation, and preparing clear segment reports for the team.",
      icon: "query_stats",
      type: "Remote / Fintech Analytics",
    },
    {
  id: "cur-explore",
  title: "Exploring & Building",
  company: "PCCE Verna",
  period: "2026",
  description: "Continuing to build and strengthen my skills in Machine Learning, Cloud technologies, and Full-Stack development through hands-on projects and practical learning.",
  icon: "rocket_launch",
  type: "Personal & Technical Development",
},
    {
  id: "ifb-wash",
  title: "R&D Test Laboratory Intern",
  company: "IFB Washing Machine Plant, Goa",
  period: "07 July 2025 — 30 August 2025",
  description: "Supported R&D Test Laboratory activities involving software testing, product validation, connected-appliance functionality, and quality compliance. Collected and analysed software-captured test data from power/energy analysers and flow meters to evaluate product performance, efficiency, and operating trends. Conducted FOTA firmware testing over Wi-Fi and developed an Arduino-based digital tachometer using sensors and an I²C LCD to measure and display washing-machine motor RPM.",
  icon: "settings_suggest",
  type: "On-Site / Industry",
},
    {
      id: "eduskills",
      title: "Data Analytics Intern",
      company: "EduSkills Foundation",
      period: "Nov 2024 — Dec 2024",
      description: "Utilized Alteryx for data wrangling, automation pipelines, and modeling. Processed heavy operational datasets to feed predictive statistical indicators into core decision panels.",
      icon: "analytics",
      type: "Virtual / Research",
    },
    {
      id: "edunet",
      title: "Data Science Intern",
      company: "Edunet Foundation",
      period: "Oct 2024 — Nov 2024",
      description: "Developed custom LLM retrieval pipelines and NLP categorization logic. Standardized operational dashboard designs to visualize intricate analytics reports, trimming query turnaround time.",
      icon: "psychology",
      type: "Virtual / Industry",
    },
    {
      id: "google-genai",
      title: "Software Engineering Internship",
      company: "Google Program",
      period: "July 2024 — Sept 2024",
      description: "Built semantic pipelines, optimized custom prompts for large-scale models, and fine-tuned lightweight ML parameters on standard NLP tasks.",
      icon: "auto_awesome",
      type: "Virtual / Specialization",
    },
    {
      id: "certifications",
      title: "Professional Certifications",
      company: "Google Cloud & Alteryx",
      period: "Sept 2024 — Nov 2024",
      description: "Machine Learning Operations (MLOps) for Generative AI, Prompt Design in Vertex AI, Gemini for Data Scientists and Analysts, and the Alteryx Designer Core Certification.",
      icon: "verified",
      type: "Certifications",
    },
  ],
  skills: [
    {
      id: "lang",
      title: "Languages",
      skills: "TypeScript, JavaScript, Python, C#, C++, Java, SQL, PHP, Embedded C, HTML5/CSS3",
    },
    {
      id: "front",
      title: "Frontend",
      skills: "React 19, Next.js, Tailwind CSS, Framer Motion, WebGL Canvas, Vite, D3.js, Responsive UI",
    },
    {
      id: "back",
      title: "Backend",
      skills: "Node.js, Express, Prisma ORM, MySQL, Supabase, REST APIs, Node Server Caching",
    },
    {
      id: "ml",
      title: "ML & Vision",
      skills: "MLOps, Model Pipelines, YOLOv8 Core, OpenCV, Flask, LLMs, Generative AI, Prompt Design, Fine-Tuning, Vector Search",
    },
    {
      id: "embed",
      title: "Embedded Systems",
      skills: "ESP32 DevKit, ESP32-CAM, Arduino, Embedded C, IoT, Bluetooth, Hardware Integration, Sensor Calibration, Tactile Microchips",
    },
    {
      id: "tools",
      title: "VR & Tools",
      skills: "Unity Engine, Meta Quest SDK, XR Interaction Toolkit, Git/GitHub, VS Code, Postman, Vercel, Figma Design, Blender 3D Modeling",
    },
    {
      id: "data",
      title: "Data & Analytics",
      skills: "Google BigQuery, Excel, Alteryx, Data Segmentation, Statistical Analysis, Reporting & Dashboards",
    },
    {
      id: "testing",
      title: "Testing & Manufacturing",
      skills: "Product Testing, Performance Testing, Durability, Vibration Analysis, FOTA Firmware Testing, Troubleshooting",
    },
  ],
};
