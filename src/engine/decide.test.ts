import { decide } from "./decide";

const invoice = {
  invoiceNumber: "INV-A-003",
  fields: { serviceDate: "15.11.2025" },
};

const memories = [
  { pattern: "Leistungsdatum", confidence: 0.6 }
];

const result = decide(invoice, memories);
console.log(result);
