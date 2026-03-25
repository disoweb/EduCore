import { Router, type IRouter } from "express";
import { students } from "./mockData";

const router: IRouter = Router();

router.get("/students", (req, res) => {
  let result = [...students];
  if (req.query.branchId) result = result.filter((s) => s.branchId === req.query.branchId);
  if (req.query.classId) result = result.filter((s) => s.classId === req.query.classId);
  if (req.query.section) result = result.filter((s) => s.section === req.query.section);
  if (req.query.search) {
    const q = (req.query.search as string).toLowerCase();
    result = result.filter((s) => `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q));
  }
  res.json(result);
});

router.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  return res.json(student);
});

router.post("/students", (req, res) => {
  const newStudent = {
    id: `stu-${Date.now()}`,
    studentId: `HIS/2025/${String(students.length + 1).padStart(3, "0")}`,
    term: "First Term",
    session: "2024/2025",
    branchName: "Victoria Island Branch",
    className: "Unknown",
    status: "active",
    ...req.body,
  };
  res.status(201).json(newStudent);
});

export default router;
