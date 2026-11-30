// src/routes/assignments.js
const router = require("express").Router();
const { PrismaClient } = require("@prisma/client");
const { authenticate, teacherOnly } = require("../middleware/auth");

const prisma = new PrismaClient();

// GET /api/assignments
// Students only see assignments for their own class, plus ones with no class (all-classes)
router.get("/", authenticate, async (req, res) => {
  try {
    const where = req.user.role === "STUDENT"
      ? { OR: [{ class: null }, { class: req.user.class }] }
      : {};
    const assignments = await prisma.assignment.findMany({ where, orderBy: { dueDate: "asc" } });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/assignments  — teacher only
// Body: { title, description, dueDate, class?, points? } — class blank = all classes
router.post("/", authenticate, teacherOnly, async (req, res) => {
  const { title, description, dueDate, class: cls, points } = req.body;
  if (!title || !dueDate) return res.status(400).json({ message: "title and dueDate required" });
  if (points != null && Number(points) > 100) {
    return res.status(400).json({ message: "points cannot exceed 100" });
  }
  try {
    const assignment = await prisma.assignment.create({
      data: {
        title,
        description,
        dueDate: new Date(dueDate),
        class: cls || null,
        points: points ? Number(points) : null,
        createdBy: req.user.name,
      },
    });
    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/assignments/:id  — teacher only
router.delete("/:id", authenticate, teacherOnly, async (req, res) => {
  try {
    await prisma.assignment.delete({ where: { id: req.params.id } });
    res.json({ message: "ลบงานแล้ว" });
  } catch (err) {
    if (err.code === "P2025") return res.status(404).json({ message: "ไม่พบงาน" });
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
