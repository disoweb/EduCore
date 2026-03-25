import { Router, type IRouter } from "express";
import { dashboardStats, recentActivities } from "./mockData";

const router: IRouter = Router();

router.get("/dashboard/stats", (_req, res) => {
  res.json(dashboardStats);
});

router.get("/dashboard/recent-activities", (_req, res) => {
  res.json(recentActivities);
});

export default router;
