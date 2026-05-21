const express = require("express");
const router = express.Router();
const sql = require("../db");
const auth = require("../middleware");

router.get("/", async (req, res) => {
  try {
    const data = await sql`SELECT * FROM "Project" ORDER BY "order" ASC`;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { title, description, tech, githubUrl, liveUrl, order } = req.body;
    const data = await sql`
      INSERT INTO "Project" (title, description, tech, "githubUrl", "liveUrl", "order")
      VALUES (${title}, ${description}, ${tech || []}, ${githubUrl || ''}, ${liveUrl || ''}, ${order || 0})
      RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const { title, description, tech, githubUrl, liveUrl, order } = req.body;
    const data = await sql`
      UPDATE "Project" SET title=${title}, description=${description}, tech=${tech || []},
      "githubUrl"=${githubUrl || ''}, "liveUrl"=${liveUrl || ''}, "order"=${order || 0}
      WHERE id=${req.params.id} RETURNING *
    `;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await sql`DELETE FROM "Project" WHERE id=${req.params.id}`;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
