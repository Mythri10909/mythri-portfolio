const express = require("express");
const router = express.Router();
const sql = require("../db");
const auth = require("../middleware");

router.get("/", async (req, res) => {
  try {
    const data = await sql`SELECT * FROM "Certification" ORDER BY "order" ASC`;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { title, issuer, description, link, order } = req.body;
    const data = await sql`
      INSERT INTO "Certification" (title, issuer, description, link, "order")
      VALUES (${title}, ${issuer}, ${description || ''}, ${link || ''}, ${order || 0})
      RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const { title, issuer, description, link, order } = req.body;
    const data = await sql`
      UPDATE "Certification" SET title=${title}, issuer=${issuer}, description=${description || ''},
      link=${link || ''}, "order"=${order || 0}
      WHERE id=${req.params.id} RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await sql`DELETE FROM "Certification" WHERE id=${req.params.id}`;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
