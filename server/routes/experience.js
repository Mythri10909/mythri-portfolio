const express = require("express");
const router = express.Router();
const sql = require("../db");
const auth = require("../middleware");

router.get("/", async (req, res) => {
  try {
    const data = await sql`SELECT * FROM "Experience" ORDER BY "order" ASC`;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { company, role, period, location, logo, points, skills, order } = req.body;
    const data = await sql`
      INSERT INTO "Experience" (company, role, period, location, logo, points, skills, "order")
      VALUES (${company}, ${role}, ${period}, ${location || ''}, ${logo || ''}, ${points || []}, ${skills || []}, ${order || 0})
      RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const { company, role, period, location, logo, points, skills, order } = req.body;
    const data = await sql`
      UPDATE "Experience" SET company=${company}, role=${role}, period=${period},
      location=${location || ''}, logo=${logo || ''}, points=${points || []}, skills=${skills || []}, "order"=${order || 0}
      WHERE id=${req.params.id} RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await sql`DELETE FROM "Experience" WHERE id=${req.params.id}`;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
