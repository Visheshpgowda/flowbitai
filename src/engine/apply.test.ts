import { recallVendorMemory } from "./recall";
import { applyVendorMemory } from "./apply";
import { Invoice } from "../types/invoice";

const auditTrail: any[] = [];

const invoice: Invoice = {
  vendor: "Supplier GmbH",
  invoiceNumber: "INV-A-003",
  rawText: "Leistungsdatum: 15.11.2025",
  fields: {
    serviceDate: null
  }
};

const memories = recallVendorMemory(invoice.vendor, auditTrail);
const result = applyVendorMemory(invoice, memories);

console.log("Normalized Invoice:", result.normalizedInvoice);
console.log("Proposed Corrections:", result.proposedCorrections);
console.log("Applied Memories:", result.appliedMemories);
console.log("Audit Trail:", auditTrail);
