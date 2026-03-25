import { Router, type IRouter } from "express";
import { admissions } from "./mockData";

const router: IRouter = Router();

router.get("/admissions", (_req, res) => {
  res.json(admissions);
});

router.post("/admissions", (req, res) => {
  const newAdmission = {
    id: `adm-${Date.now()}`,
    applicationNo: `HIS/ADM/2025/${String(admissions.length + 1).padStart(3, "0")}`,
    applicationDate: new Date().toISOString().split("T")[0],
    status: "pending",
    interviewDate: "",
    remarks: "",
    branchName: "Victoria Island Branch",
    ...req.body,
  };
  res.status(201).json(newAdmission);
});

export default router;
