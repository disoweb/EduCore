import { Router, type IRouter } from "express";
import { transportRoutes, buses } from "./mockData";

const router: IRouter = Router();

router.get("/transport/routes", (_req, res) => {
  res.json(transportRoutes);
});

router.get("/transport/buses", (_req, res) => {
  res.json(buses);
});

export default router;
