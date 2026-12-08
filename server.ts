import 'dotenv/config';
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Resend } from 'resend';
import { handleChatRequest } from './server/chatService';

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.set('trust proxy', 1);
  const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

  app.use(express.json({ limit: '16kb' }));

  // API routes
  app.post("/api/send", async (req, res) => {
    const { name, email, message } = req.body;

    if (!resend) {
      console.error("RESEND_API_KEY is not set.");
      return res.status(500).json({ error: "Email service not configured" });
    }

    try {
      const data = await resend.emails.send({
        from: 'Contact Form <onboarding@resend.dev>',
        to: ['christian.saccani99@gmail.com'],
        subject: `New Contact from ${name}`,
        replyTo: email,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      });

      res.status(200).json(data);
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  app.post("/api/chat", async (req, res) => {
    const clientIp =
      (typeof req.headers['x-forwarded-for'] === 'string'
        ? req.headers['x-forwarded-for'].split(',')[0]?.trim()
        : undefined) ||
      req.ip ||
      'unknown';

    const result = await handleChatRequest(req.body ?? {}, clientIp);
    res.status(result.status).json(result.body);
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
