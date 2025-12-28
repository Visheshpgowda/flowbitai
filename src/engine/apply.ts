import { Invoice } from "../types/invoice";
import { VendorMemory } from "./recall";
import { addAudit } from "../db/audit";

export interface ApplyResult {
  normalizedInvoice: Invoice;
  proposedCorrections: string[];
  appliedMemories: VendorMemory[];
}

export function applyVendorMemory(
  invoice: Invoice,
  memories: VendorMemory[]
): ApplyResult {
  const normalizedInvoice: Invoice = JSON.parse(JSON.stringify(invoice));
  const proposedCorrections: string[] = [];
  const appliedMemories: VendorMemory[] = [];

  for (const memory of memories) {
    const { pattern, targetField, confidence } = memory;

    if (!invoice.rawText.includes(pattern)) {
      continue;
    }

    if (confidence >= 0.6) {
      // Auto-apply
      if (targetField === "serviceDate") {
        const match = invoice.rawText.match(/(\d{2}\.\d{2}\.\d{4})/);
        if (match) {
          normalizedInvoice.fields.serviceDate = match[1];
          appliedMemories.push(memory);

          addAudit(
            "apply",
            `Auto-filled ${targetField} using pattern '${pattern}' (confidence ${confidence})`
          );
        }
      }
    } else {
      // Suggest only
      proposedCorrections.push(
        `Possible ${targetField} detected using '${pattern}', confidence too low to auto-apply`
      );

      addAudit(
        "apply",
        `Suggested ${targetField} using '${pattern}' (confidence ${confidence})`
      );
    }
  }

  return {
    normalizedInvoice,
    proposedCorrections,
    appliedMemories,
  };
}
