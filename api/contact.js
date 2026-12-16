const nodemailer = require("nodemailer");

function json(res, status, body) {
  res.status(status).json(body);
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Method not allowed" });
  }

  const {
    name,
    email,
    phone = "",
    company = "",
    service = "",
    budget = "",
    message,
    website = "",
  } = req.body || {};

  if (website) return json(res, 200, { ok: true });

  if (
    typeof name !== "string" || !name.trim() || name.length > 100 ||
    typeof email !== "string" || !email.trim() || email.length > 255 ||
    typeof message !== "string" || !message.trim() || message.length > 3000
  ) {
    return json(res, 400, { error: "Please complete the required fields." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(res, 400, { error: "Please enter a valid email address." });
  }

  const requiredEnv = ["SMTP_USER", "SMTP_PASS", "MAIL_TO"];
  if (requiredEnv.some((key) => !process.env[key])) {
    return json(res, 500, { error: "Email delivery is not configured." });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const safe = (value) => String(value).replace(/[<>]/g, "");
  const text = [
    `Name: ${safe(name.trim())}`,
    `Email: ${safe(email.trim())}`,
    `Phone: ${safe(phone)}`,
    `Company: ${safe(company)}`,
    `Service: ${safe(service)}`,
    `Budget: ${safe(budget)}`,
    "",
    "Message:",
    safe(message.trim()),
  ].join("\n");

  try {
    await transporter.sendMail({
      from: `YonderPhoenix website <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: email.trim(),
      subject: `Website inquiry from ${safe(name.trim())}`,
      text,
    });
    return json(res, 200, { ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return json(res, 502, { error: "Message could not be sent. Please try again." });
  }
};
