import { Router, type IRouter } from "express";
import { attendance, staffAttendance } from "./mockData";

const router: IRouter = Router();

router.get("/attendance/students", (req, res) => {
  let result = [...attendance];
  if (req.query.classId) result = result.filter((a) => a.classId === req.query.classId);
  if (req.query.date) result = result.filter((a) => a.date === req.query.date);
  if (req.query.studentId) result = result.filter((a) => a.studentId === req.query.studentId);
  res.json(result);
});

router.post("/attendance/students", (req, res) => {
  const newRecord = { id: `att-${Date.now()}`, markedBy: "Current User", ...req.body };
  res.status(201).json(newRecord);
});

router.get("/attendance/staff", (req, res) => {
  let result = [...staffAttendance];
  if (req.query.date) result = result.filter((a) => a.date === req.query.date);
  res.json(result);
});

export default router;
