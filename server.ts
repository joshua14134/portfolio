import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import crypto from "crypto";
import { sendContactEmail, activeProvider, type MailResult } from "./mailer";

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

// Starts empty on purpose — no fabricated testimonials. Real messages arrive
// through POST /api/contact and are kept in memory only (cleared on restart).
const messageHistory: Message[] = [];

app.post("/api/contact", async (req, res) => {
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

    // The site hands visitors off to WhatsApp, so this endpoint only maintains
    // the in-memory feed. It still mirrors the message to email when a provider
    // is configured — a useful backup — but stays quiet when one isn't.
    let mail: MailResult = { delivered: false, provider: "none" };
    if (activeProvider() !== "none") {
      mail = await sendContactEmail({
        name: newMessage.name,
        email: newMessage.email,
        text: newMessage.text,
        date: newMessage.date,
      });
      if (mail.delivered) {
        console.log(`[contact] email copy delivered via ${mail.provider} from ${newMessage.email}`);
      } else {
        console.warn(`[contact] email copy NOT delivered (${mail.provider}): ${mail.error}`);
      }
    }

    return res.status(200).json({
      success: true,
      delivered: mail.delivered,
      provider: mail.provider,
      messages: messageHistory,
    });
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

    const provider = activeProvider();
    if (provider === "none") {
      console.warn(
        "[mailer] No email backup configured — the contact form hands visitors off to WhatsApp instead.\n" +
        "         Optional: add RESEND_API_KEY, WEB3FORMS_ACCESS_KEY, or SMTP_HOST/SMTP_USER/SMTP_PASS to .env for an email copy too (see .env.example)."
      );
    } else {
      console.log(`[mailer] Email backup active via: ${provider} — every contact message is also emailed to you.`);
    }
  });
}

startServer();
