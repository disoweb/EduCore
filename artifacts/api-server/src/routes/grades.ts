import { Router, type IRouter } from "express";
import { grades, students } from "./mockData";

const router: IRouter = Router();

const getGrade = (score: number): string => {
  if (score >= 75) return "A1";
  if (score >= 70) return "B2";
  if (score >= 65) return "B3";
  if (score >= 60) return "C4";
  if (score >= 55) return "C5";
  if (score >= 50) return "C6";
  if (score >= 45) return "D7";
  if (score >= 40) return "E8";
  return "F9";
};

const getRemark = (grade: string): string => {
  const remarks: Record<string, string> = { A1: "Excellent", B2: "Very Good", B3: "Good", C4: "Credit", C5: "Credit", C6: "Credit", D7: "Pass", E8: "Pass", F9: "Fail" };
  return remarks[grade] || "Unknown";
};

router.get("/grades", (req, res) => {
  let result = [...grades];
  if (req.query.classId) result = result.filter((g) => g.classId === req.query.classId);
  if (req.query.studentId) result = result.filter((g) => g.studentId === req.query.studentId);
  if (req.query.subjectId) result = result.filter((g) => g.subjectId === req.query.subjectId);
  if (req.query.term) result = result.filter((g) => g.term === req.query.term);
  res.json(result);
});

router.post("/grades", (req, res) => {
  const total = (req.body.caScore || 0) + (req.body.examScore || 0);
  const grade = getGrade(total);
  const newGrade = {
    id: `grd-${Date.now()}`,
    totalScore: total,
    grade,
    remark: getRemark(grade),
    position: 1,
    studentName: "Student",
    subjectName: "Subject",
    className: "Class",
    ...req.body,
  };
  res.status(201).json(newGrade);
});

router.get("/grades/report-cards/:studentId", (req, res) => {
  const student = students.find((s) => s.id === req.params.studentId);
  if (!student) return res.status(404).json({ error: "Student not found" });
  const studentGrades = grades.filter((g) => g.studentId === req.params.studentId);
  const totalScore = studentGrades.reduce((sum, g) => sum + g.totalScore, 0);
  const average = studentGrades.length > 0 ? totalScore / studentGrades.length : 0;
  const reportCard = {
    studentId: student.id,
    studentName: `${student.firstName} ${student.lastName}`,
    studentPhoto: student.photo,
    className: student.className,
    section: student.section,
    term: student.term,
    session: student.session,
    branchName: student.branchName,
    grades: studentGrades,
    totalScore,
    average: Math.round(average * 10) / 10,
    position: 2,
    outOf: 45,
    attendanceCount: 48,
    totalDays: 55,
    teacherRemark: "A diligent and hardworking student. Keep it up!",
    principalRemark: "Excellent performance. Continue to strive for excellence.",
  };
  return res.json(reportCard);
});

export default router;
