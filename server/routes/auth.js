const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sql = require("../db");

const SECURITY_ANSWER = "abhishek";

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const users = await sql`SELECT * FROM "Admin" WHERE email = ${email}`;
    if (users.length === 0) return res.status(401).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, users[0].password);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: users[0].id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/reset-password", async (req, res) => {
  try {
    const { securityAnswer, newPassword } = req.body;

    if (!securityAnswer || securityAnswer.trim().toLowerCase() !== SECURITY_ANSWER) {
      return res.status(401).json({ error: "Incorrect security answer" });
    }

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const users = await sql`SELECT id FROM "Admin" LIMIT 1`;
    if (users.length === 0) return res.status(404).json({ error: "No admin found" });

    await sql`UPDATE "Admin" SET password = ${hashedPassword} WHERE id = ${users[0].id}`;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
