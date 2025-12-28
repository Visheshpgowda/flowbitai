import { processInvoice } from "./processInvoice";
import { Invoice } from "../types/invoice";

const invoice: Invoice = {
  vendor: "Supplier GmbH",
  invoiceNumber: "INV-A-003",
  rawText: "Leistungsdatum: 15.11.2025",
  fields: {
    serviceDate: null
  }
};

const result = processInvoice(invoice);

console.log(JSON.stringify(result, null, 2));
