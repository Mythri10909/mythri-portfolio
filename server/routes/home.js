const express = require("express");
const router = express.Router();
const sql = require("../db");
const auth = require("../middleware");

router.get("/", async (req, res) => {
  try {
    const data = await sql`SELECT * FROM "HomeContent" LIMIT 1`;
    res.json(data[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/", auth, async (req, res) => {
  try {
    const { greeting, typingTexts, subtitle, description, profileImage, resumeUrl } = req.body;
    const existing = await sql`SELECT id FROM "HomeContent" LIMIT 1`;

    if (existing.length > 0) {
      const data = await sql`
        UPDATE "HomeContent" SET greeting=${greeting || ''}, "typingTexts"=${typingTexts || []},
        subtitle=${subtitle || ''}, description=${description || ''}, "profileImage"=${profileImage || ''},
        "resumeUrl"=${resumeUrl || ''}
        WHERE id=${existing[0].id} RETURNING *
      `;
      res.json(data[0]);
    } else {
      const data = await sql`
        INSERT INTO "HomeContent" (greeting, "typingTexts", subtitle, description, "profileImage", "resumeUrl")
        VALUES (${greeting || ''}, ${typingTexts || []}, ${subtitle || ''}, ${description || ''}, ${profileImage || ''}, ${resumeUrl || ''})
        RETURNING *
      `;
      res.json(data[0]);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
