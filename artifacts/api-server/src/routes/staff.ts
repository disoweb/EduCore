import { Router, type IRouter } from "express";
import { staff } from "./mockData";

const router: IRouter = Router();

router.get("/staff", (req, res) => {
  let result = [...staff];
  if (req.query.branchId) result = result.filter((s) => s.branchId === req.query.branchId);
  if (req.query.role) result = result.filter((s) => s.role === req.query.role);
  if (req.query.search) {
    const q = (req.query.search as string).toLowerCase();
    result = result.filter((s) => `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) || s.staffId.toLowerCase().includes(q));
  }
  res.json(result);
});

router.get("/staff/:id", (req, res) => {
  const member = staff.find((s) => s.id === req.params.id);
  if (!member) return res.status(404).json({ error: "Staff not found" });
  return res.json(member);
});

router.post("/staff", (req, res) => {
  const newMember = {
    id: `st-${Date.now()}`,
    staffId: `HIS/STF/${String(staff.length + 1).padStart(3, "0")}`,
    photo: "",
    subjects: [],
    classes: [],
    status: "active",
    branchName: "Victoria Island Branch",
    ...req.body,
  };
  res.status(201).json(newMember);
});

export default router;
