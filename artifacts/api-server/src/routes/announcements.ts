import { Router, type IRouter } from "express";
import { announcements } from "./mockData";

const router: IRouter = Router();

router.get("/announcements", (req, res) => {
  let result = [...announcements];
  if (req.query.audience && req.query.audience !== "All") result = result.filter((a) => a.audience === req.query.audience || a.audience === "All");
  if (req.query.branchId) result = result.filter((a) => a.branchId === req.query.branchId || a.branchId === "");
  res.json(result);
});

router.post("/announcements", (req, res) => {
  const newAnn = { id: `ann-${Date.now()}`, postedBy: "Current User", postedDate: new Date().toISOString().split("T")[0], isActive: true, branchName: "All Branches", branchId: "", ...req.body };
  res.status(201).json(newAnn);
});

export default router;
