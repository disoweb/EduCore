import { Router, type IRouter } from "express";
import { healthRecords } from "./mockData";

const router: IRouter = Router();

router.get("/health-records", (req, res) => {
  let result = [...healthRecords];
  if (req.query.studentId) result = result.filter((h) => h.studentId === req.query.studentId);
  res.json(result);
});

router.post("/health-records", (req, res) => {
  const newRecord = { id: `hlth-${Date.now()}`, status: "active", studentName: "Student", bloodGroup: "O+", allergies: "None", ...req.body };
  res.status(201).json(newRecord);
});

export default router;
