import { Router, type IRouter } from "express";
import { books, borrowings } from "./mockData";

const router: IRouter = Router();

router.get("/library/books", (req, res) => {
  let result = [...books];
  if (req.query.search) {
    const q = (req.query.search as string).toLowerCase();
    result = result.filter((b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.isbn.includes(q));
  }
  if (req.query.available === "true") result = result.filter((b) => b.availableCopies > 0);
  res.json(result);
});

router.post("/library/books", (req, res) => {
  const newBook = { id: `bk-${Date.now()}`, availableCopies: req.body.copies, status: "available", ...req.body };
  res.status(201).json(newBook);
});

router.get("/library/borrowings", (_req, res) => {
  res.json(borrowings);
});

router.post("/library/borrowings", (req, res) => {
  const newBorrowing = { id: `brw-${Date.now()}`, borrowDate: new Date().toISOString().split("T")[0], returnDate: "", status: "borrowed", fine: 0, bookTitle: "Book", borrowerName: "Borrower", ...req.body };
  res.status(201).json(newBorrowing);
});

export default router;
