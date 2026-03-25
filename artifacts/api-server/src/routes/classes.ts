import { Router, type IRouter } from "express";
import { classes } from "./mockData";

const router: IRouter = Router();

router.get("/classes", (req, res) => {
  let result = [...classes];
  if (req.query.branchId) result = result.filter((c) => c.branchId === req.query.branchId);
  if (req.query.section) result = result.filter((c) => c.section === req.query.section);
  res.json(result);
});

router.post("/classes", (req, res) => {
  const newClass = { id: `cls-${Date.now()}`, studentCount: 0, subjects: [], branchName: "Victoria Island Branch", classTeacherName: "", ...req.body };
  res.status(201).json(newClass);
});

export default router;
