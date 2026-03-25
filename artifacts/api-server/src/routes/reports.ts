import { Router, type IRouter } from "express";
import { auditLogs } from "./mockData";

const router: IRouter = Router();

router.get("/reports/attendance", (_req, res) => {
  res.json({
    startDate: "2025-02-01",
    endDate: "2025-02-24",
    totalDays: 18,
    overallRate: 89.8,
    studentSummaries: [
      { studentId: "stu-1", studentName: "Adaeze Okonkwo", presentDays: 17, absentDays: 1, lateDays: 0, percentage: 94.4 },
      { studentId: "stu-2", studentName: "Emeka Nwosu", presentDays: 16, absentDays: 2, lateDays: 0, percentage: 88.9 },
      { studentId: "stu-5", studentName: "Babajide Adeyemi", presentDays: 14, absentDays: 3, lateDays: 1, percentage: 77.8 },
      { studentId: "stu-7", studentName: "Tunde Fashola", presentDays: 18, absentDays: 0, lateDays: 0, percentage: 100 },
      { studentId: "stu-10", studentName: "Ifeoma Obi", presentDays: 15, absentDays: 2, lateDays: 1, percentage: 83.3 },
    ],
  });
});

router.get("/reports/financial", (_req, res) => {
  res.json({
    term: "First Term",
    session: "2024/2025",
    totalExpected: 186000000,
    totalCollected: 150720000,
    totalOutstanding: 35280000,
    collectionRate: 81.0,
    breakdown: [
      { feeType: "School Fees", expected: 120000000, collected: 97200000, outstanding: 22800000 },
      { feeType: "Development Levy", expected: 30000000, collected: 27000000, outstanding: 3000000 },
      { feeType: "Hostel Fees", expected: 24000000, collected: 18720000, outstanding: 5280000 },
      { feeType: "Bus Fees", expected: 12000000, collected: 7800000, outstanding: 4200000 },
    ],
    monthlyCollection: [
      { month: "Sep", value: 52000000 },
      { month: "Oct", value: 68000000 },
      { month: "Nov", value: 74000000 },
      { month: "Dec", value: 48000000 },
      { month: "Jan", value: 82000000 },
      { month: "Feb", value: 68000000 },
    ],
  });
});

router.get("/audit-logs", (req, res) => {
  let result = [...auditLogs];
  if (req.query.userId) result = result.filter((l) => l.userId === req.query.userId);
  if (req.query.action) result = result.filter((l) => l.action === req.query.action);
  const limit = req.query.limit ? parseInt(req.query.limit as string) : result.length;
  res.json(result.slice(0, limit));
});

export default router;
