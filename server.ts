import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import crypto from "crypto";

dotenv.config();

const app = express();
const PORT = 3000;

const ipRequestHistory = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_MINUTE = 5;

function isIPRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = ipRequestHistory.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS_PER_MINUTE) {
    return true;
  }

  validTimestamps.push(now);
  ipRequestHistory.set(ip, validTimestamps);
  return false;
}

app.use(express.json());

interface Message {
  id: string;
  name: string;
  email: string;
  text: string;
  date: string;
}

const messageHistory: Message[] = [
  {
    id: "1",
    name: "Dr. Maria Souza",
    email: "mariasouza@pcce.edu",
    text: "Impressive work bridging hardware and AI, Joshua. Keep up the high standard at PCCE!",
    date: "July 08, 2026",
  },
  {
    id: "2",
    name: "Google Recruiter Team",
    email: "talent-acquisition@google.com",
    text: "We loved your prompt engineering work during the Google Generative AI internship. Let's stay in touch!",
    date: "July 10, 2026",
  },
  {
    id: "3",
    name: "IFB Plant Manager",
    email: "rnd-vibration@ifb.co.in",
    text: "Outstanding commitment during your R&D lab test internship, Joshua. Your compliance validations were spot on.",
    date: "July 11, 2026",
  },
];

app.post("/api/contact", (req, res) => {
  try {
    const clientIP = req.ip || "unknown-ip";
    if (isIPRateLimited(clientIP)) {
      return res.status(429).json({ error: "Too many contact form submissions. Please wait a minute and try again." });
    }

    const { name, email, text } = req.body;
    if (!name || !text) {
      return res.status(400).json({ error: "Name and message are required." });
    }

    const sanitizedName = String(name).trim().slice(0, 100).replace(/<[^>]*>/g, "");
    const sanitizedEmail = String(email || "anonymous@visitor.com").trim().slice(0, 100).replace(/<[^>]*>/g, "");
    const sanitizedText = String(text).trim().slice(0, 1000).replace(/<[^>]*>/g, "");

    if (!sanitizedName || !sanitizedText) {
      return res.status(400).json({ error: "Invalid message contents provided." });
    }

    const newMessage: Message = {
      id: crypto.randomUUID(),
      name: sanitizedName,
      email: sanitizedEmail,
      text: sanitizedText,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    messageHistory.unshift(newMessage);

    if (messageHistory.length > 100) {
      messageHistory.splice(100);
    }

    return res.status(200).json({ success: true, messages: messageHistory });
  } catch (error: any) {
    return res.status(500).json({ error: "An internal server error occurred." });
  }
});

app.get("/api/contact", (req, res) => {
  res.json({ messages: messageHistory });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
