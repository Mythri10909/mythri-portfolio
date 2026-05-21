const express = require("express");
const router = express.Router();
const sql = require("../db");
const auth = require("../middleware");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Public - send message
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required" });
    }

    await sql`
      INSERT INTO "Message" (name, email, subject, message)
      VALUES (${name}, ${email}, ${subject || ''}, ${message})
    `;

    if (process.env.EMAIL_USER) {
      transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `Portfolio Contact: ${subject || 'New Message'}`,
        html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`
      }).catch(() => {});
    }

    res.json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - get all messages
router.get("/", auth, async (req, res) => {
  try {
    const data = await sql`SELECT * FROM "Message" ORDER BY "createdAt" DESC`;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - delete message
router.delete("/:id", auth, async (req, res) => {
  try {
    await sql`DELETE FROM "Message" WHERE id=${req.params.id}`;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
