import { Router, type IRouter } from "express";
import { timetable } from "./mockData";

const router: IRouter = Router();

router.get("/timetable", (req, res) => {
  let result = [...timetable];
  if (req.query.classId) result = result.filter((t) => t.classId === req.query.classId);
  res.json(result);
});

export default router;
