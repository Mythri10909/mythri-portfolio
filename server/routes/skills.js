const express = require("express");
const router = express.Router();
const sql = require("../db");
const auth = require("../middleware");

router.get("/", async (req, res) => {
  try {
    const data = await sql`SELECT * FROM "Skill" ORDER BY "order" ASC`;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { category, items, order } = req.body;
    const data = await sql`
      INSERT INTO "Skill" (category, items, "order")
      VALUES (${category}, ${items || []}, ${order || 0})
      RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const { category, items, order } = req.body;
    const data = await sql`
      UPDATE "Skill" SET category=${category}, items=${items || []}, "order"=${order || 0}
      WHERE id=${req.params.id} RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await sql`DELETE FROM "Skill" WHERE id=${req.params.id}`;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
