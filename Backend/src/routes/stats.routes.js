import express from "express";
import User from "../models/User.js";       // apna user model import karna
import Project from "../models/Project.js"; // agar projects model hai
import Contact from "../models/Contact.js"; // agar contact/messages model hai

const router = express.Router();

// GET /api/stats
router.get("/", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProjects = await Project.countDocuments();
    const totalMessages = await Contact.countDocuments();

    res.json({
      totalUsers,
      totalProjects,
      totalMessages,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
