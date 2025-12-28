import { Router } from "express";
import { processInvoice } from "../services/invoice.service";

const router = Router();

// Home page
router.get("/", (_req, res) => {
  res.render("index");
});

// Submit invoice
router.post("/process", (req, res) => {
  const { vendor, invoiceNumber, rawText } = req.body;

  const result = processInvoice({
    vendor,
    invoiceNumber,
    rawText,
    fields: { serviceDate: null }
  });

  res.render("result", { result });
});

export default router;
