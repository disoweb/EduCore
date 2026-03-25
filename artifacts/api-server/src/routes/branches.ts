import { Router, type IRouter } from "express";
import { branches } from "./mockData";

const router: IRouter = Router();

router.get("/branches", (_req, res) => {
  res.json(branches);
});

router.get("/branches/:id", (req, res) => {
  const branch = branches.find((b) => b.id === req.params.id);
  if (!branch) return res.status(404).json({ error: "Branch not found" });
  return res.json(branch);
});

router.post("/branches", (req, res) => {
  const newBranch = { id: `br-${Date.now()}`, studentCount: 0, staffCount: 0, status: "active", ...req.body };
  res.status(201).json(newBranch);
});

export default router;
