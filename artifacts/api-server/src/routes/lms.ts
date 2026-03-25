import { Router, type IRouter } from "express";
import { lmsCourses } from "./mockData";

const router: IRouter = Router();

const assignments = [
  { id: "asgn-1", title: "Algebra Problem Set 1", description: "Solve the 20 algebra problems", courseId: "lms-1", courseName: "SSS 1 Mathematics", dueDate: "2025-02-28", totalMarks: 20, submittedCount: 38, status: "active" },
  { id: "asgn-2", title: "Essay: My Community", description: "Write a 300-word essay about your community", courseId: "lms-2", courseName: "SSS 1 English Language", dueDate: "2025-03-01", totalMarks: 15, submittedCount: 42, status: "active" },
  { id: "asgn-3", title: "Matter States Lab Report", description: "Submit lab report on states of matter experiment", courseId: "lms-3", courseName: "JSS 1 Basic Science", dueDate: "2025-02-25", totalMarks: 10, submittedCount: 35, status: "overdue" },
];

router.get("/lms/courses", (req, res) => {
  let result = [...lmsCourses];
  if (req.query.classId) result = result.filter((c) => c.classId === req.query.classId);
  if (req.query.teacherId) result = result.filter((c) => c.teacherId === req.query.teacherId);
  res.json(result);
});

router.post("/lms/courses", (req, res) => {
  const newCourse = { id: `lms-${Date.now()}`, modules: 0, completedModules: 0, enrolledStudents: 0, status: "draft", thumbnail: "", subjectName: "Subject", className: "Class", teacherName: "Teacher", ...req.body };
  res.status(201).json(newCourse);
});

router.get("/lms/assignments", (req, res) => {
  let result = [...assignments];
  if (req.query.courseId) result = result.filter((a) => a.courseId === req.query.courseId);
  res.json(result);
});

export default router;
