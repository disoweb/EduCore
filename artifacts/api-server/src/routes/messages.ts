import { Router, type IRouter } from "express";
import { messages } from "./mockData";

const router: IRouter = Router();

router.get("/messages", (_req, res) => {
  res.json(messages);
});

router.post("/messages", (req, res) => {
  const newMsg = { id: `msg-${Date.now()}`, senderId: "current-user", senderName: "Current User", senderRole: "Admin", timestamp: new Date().toISOString(), isRead: false, ...req.body };
  res.status(201).json(newMsg);
});

export default router;
