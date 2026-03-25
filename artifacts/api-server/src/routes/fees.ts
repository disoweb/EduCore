import { Router, type IRouter } from "express";
import { fees } from "./mockData";

const router: IRouter = Router();

router.get("/fees", (req, res) => {
  let result = [...fees];
  if (req.query.studentId) result = result.filter((f) => f.studentId === req.query.studentId);
  if (req.query.status) result = result.filter((f) => f.status === req.query.status);
  if (req.query.term) result = result.filter((f) => f.term === req.query.term);
  res.json(result);
});

router.post("/fees/payment", (req, res) => {
  const newRecord = {
    id: `fee-${Date.now()}`,
    receiptNo: `RCP-${Date.now()}`,
    paymentDate: new Date().toISOString().split("T")[0],
    balance: 0,
    status: "paid",
    studentName: "Student",
    className: "Class",
    branchName: "Branch",
    dueDate: "",
    ...req.body,
  };
  res.status(201).json(newRecord);
});

router.get("/fees/summary", (_req, res) => {
  const totalExpected = fees.reduce((sum, f) => sum + f.amount, 0);
  const totalCollected = fees.reduce((sum, f) => sum + f.amountPaid, 0);
  const totalOutstanding = totalExpected - totalCollected;
  res.json({
    totalExpected,
    totalCollected,
    totalOutstanding,
    collectionRate: Math.round((totalCollected / totalExpected) * 100 * 10) / 10,
    byFeeType: [
      { feeType: "School Fees", expected: 800000, collected: 650000, outstanding: 150000 },
      { feeType: "Development Levy", expected: 150000, collected: 130000, outstanding: 20000 },
      { feeType: "Hostel Fees", expected: 200000, collected: 180000, outstanding: 20000 },
    ],
    byBranch: [
      { branchName: "Victoria Island", expected: 450000, collected: 380000, outstanding: 70000 },
      { branchName: "Lekki", expected: 280000, collected: 240000, outstanding: 40000 },
      { branchName: "Ikeja", expected: 200000, collected: 160000, outstanding: 40000 },
      { branchName: "Abuja", expected: 220000, collected: 180000, outstanding: 40000 },
    ],
  });
});

export default router;
