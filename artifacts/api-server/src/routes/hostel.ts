import { Router, type IRouter } from "express";
import { hostelRooms } from "./mockData";

const router: IRouter = Router();

const hostelAllocations = [
  { id: "ha-1", studentId: "stu-1", studentName: "Adaeze Okonkwo", roomId: "hr-1", roomNumber: "101", block: "A Block (Boys)", session: "2024/2025", checkInDate: "2024-09-09", checkOutDate: "", status: "active", feeStatus: "paid" },
  { id: "ha-2", studentId: "stu-7", studentName: "Tunde Fashola", roomId: "hr-1", roomNumber: "101", block: "A Block (Boys)", session: "2024/2025", checkInDate: "2024-09-09", checkOutDate: "", status: "active", feeStatus: "paid" },
  { id: "ha-3", studentId: "stu-9", studentName: "Abubakar Bello", roomId: "hr-6", roomNumber: "101", block: "A Block (Boys)", session: "2024/2025", checkInDate: "2024-09-09", checkOutDate: "", status: "active", feeStatus: "partial" },
];

router.get("/hostel/rooms", (_req, res) => {
  res.json(hostelRooms);
});

router.get("/hostel/allocations", (_req, res) => {
  res.json(hostelAllocations);
});

router.post("/hostel/allocations", (req, res) => {
  const newAllocation = { id: `ha-${Date.now()}`, studentName: "Student", roomNumber: "TBD", block: "TBD", checkOutDate: "", status: "active", feeStatus: "unpaid", ...req.body };
  res.status(201).json(newAllocation);
});

export default router;
