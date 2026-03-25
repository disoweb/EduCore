import { Router, type IRouter } from "express";
import { exams } from "./mockData";

const router: IRouter = Router();

router.get("/exams", (req, res) => {
  let result = [...exams];
  if (req.query.term) result = result.filter((e) => e.term === req.query.term);
  if (req.query.classId) result = result.filter((e) => e.classId === req.query.classId);
  res.json(result);
});

router.post("/exams", (req, res) => {
  const newExam = { id: `ex-${Date.now()}`, status: "upcoming", subjectName: "Subject", className: "Class", section: "SSS", ...req.body };
  res.status(201).json(newExam);
});

export default router;
