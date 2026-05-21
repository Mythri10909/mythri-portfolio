const express = require("express");
const router = express.Router();
const sql = require("../db");
const auth = require("../middleware");

router.get("/", async (req, res) => {
  try {
    const data = await sql`SELECT * FROM "Education" ORDER BY "order" ASC`;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { school, degree, period, cgpa, coursework, order } = req.body;
    const data = await sql`
      INSERT INTO "Education" (school, degree, period, cgpa, coursework, "order")
      VALUES (${school}, ${degree}, ${period}, ${cgpa || ''}, ${coursework || []}, ${order || 0})
      RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const { school, degree, period, cgpa, coursework, order } = req.body;
    const data = await sql`
      UPDATE "Education" SET school=${school}, degree=${degree}, period=${period},
      cgpa=${cgpa || ''}, coursework=${coursework || []}, "order"=${order || 0}
      WHERE id=${req.params.id} RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await sql`DELETE FROM "Education" WHERE id=${req.params.id}`;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
