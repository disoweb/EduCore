import { Router, type IRouter } from "express";
import { subjects } from "./mockData";

const router: IRouter = Router();

router.get("/subjects", (req, res) => {
  let result = [...subjects];
  if (req.query.section) result = result.filter((s) => s.section === req.query.section);
  res.json(result);
});

router.post("/subjects", (req, res) => {
  const newSubject = { id: `sub-${Date.now()}`, classes: [], teacherName: "", ...req.body };
  res.status(201).json(newSubject);
});

export default router;
