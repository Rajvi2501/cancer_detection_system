import { Router } from "express";

const router = Router();

const projects = [
  { _id: 1, title: "Project A", description: "Description A" },
  { _id: 2, title: "Project B", description: "Description B" }
];

router.get("/", (req, res) => {
  res.json(projects);
});

export default router;
