const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// In-memory message store (replace with a database/email service in production)
const messages = [];

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "zulham-portfolio-backend" });
});

// Contact form submission
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  const entry = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  };

  messages.push(entry);

  // TODO: integrate email provider (nodemailer/SendGrid/Resend) here
  console.log("[Contact Form]", entry);

  res.status(201).json({
    message: "Thank you! Your message has been received.",
    id: entry.id,
  });
});

// List received messages (admin/dev only)
app.get("/api/messages", (_req, res) => {
  res.json({ count: messages.length, messages });
});

// Serve static frontend
const frontendDir = path.join(__dirname, "..", "frontend");
app.use(express.static(frontendDir));

// Fallback to index.html for client-side routing / direct asset access
app.get("*", (_req, res) => {
  res.sendFile(path.join(frontendDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
  console.log(`Serving frontend from ${frontendDir}`);
});
