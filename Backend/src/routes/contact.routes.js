import { Router } from "express";

const router = Router();

router.post("/", (req, res) => {
  const { name, email, message } = req.body;
  console.log("📩 New contact message:", { name, email, message });
  res.json({ success: true, message: "Message received" });
});

export default router;
