import { Router, type IRouter } from "express";
import { roles } from "./mockData";

const router: IRouter = Router();

router.get("/roles", (_req, res) => {
  res.json(roles);
});

export default router;
