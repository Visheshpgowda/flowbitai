import { processInvoice } from "../engine/processInvoice";
import { learn } from "../engine/learn";
import db from "../db/db";
import { Invoice } from "../types/invoice";

console.log("========== RUN 1 : FIRST INVOICE ==========");

const invoice1: Invoice = {
  vendor: "Supplier GmbH",
  invoiceNumber: "INV-A-001",
  rawText: "Leistungsdatum: 10.11.2025",
  fields: {
    serviceDate: null
  }
};

const result1 = processInvoice(invoice1);
console.log(JSON.stringify(result1, null, 2));

/*
Expected:
- requiresHumanReview = true
- confidenceScore = 0.6
*/

console.log("\n========== HUMAN APPROVES CORRECTION ==========");

// 👇 THIS IS THE HUMAN CORRECTION
// Memory ID = 1 (check vendor_memory table if unsure)
learn(db, 1, true);

console.log("\n========== RUN 2 : SAME VENDOR (LEARNED) ==========");

const invoice2: Invoice = {
  vendor: "Supplier GmbH",
  invoiceNumber: "INV-A-003",
  rawText: "Leistungsdatum: 18.11.2025",
  fields: {
    serviceDate: null
  }
};

const result2 = processInvoice(invoice2);
console.log(JSON.stringify(result2, null, 2));

/*
Expected:
- requiresHumanReview = false
- confidenceScore >= 0.7
*/
