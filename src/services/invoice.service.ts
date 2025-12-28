import { Invoice } from "../types/invoice";
import { recallVendorMemory } from "../engine/recall";
import { applyVendorMemory } from "../engine/apply";
import { decide } from "../engine/decide";

export function processInvoice(invoice: Invoice) {
  const auditTrail: any[] = [];

  const memories = recallVendorMemory(invoice.vendor);
  const applied = applyVendorMemory(invoice, memories);
  const decision = decide(
    applied.normalizedInvoice,
    applied.appliedMemories
  );

  auditTrail.push({
    step: "final",
    details: `Decision: ${decision.decision}`
  });

  return {
    ...applied,
    decision,
    auditTrail
  };
}
