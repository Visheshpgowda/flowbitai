import { recallVendorMemory } from "./recall";
import { applyVendorMemory } from "./apply";
import { decide } from "./decide";
import { getAuditTrail } from "../db/audit";
import { Invoice } from "../types/invoice";

export function processInvoice(invoice: Invoice) {
  // 1️⃣ Recall vendor-specific memories
  const memories = recallVendorMemory(invoice.vendor);

  // 2️⃣ Apply memories to invoice
  const applyResult = applyVendorMemory(invoice, memories);

  // 3️⃣ Decide approval vs human review
  const decisionResult = decide(
    applyResult.normalizedInvoice,
    applyResult.appliedMemories
  );

  // 4️⃣ Final Flowbit-style response
  return {
    normalizedInvoice: applyResult.normalizedInvoice,
    proposedCorrections: applyResult.proposedCorrections,
    requiresHumanReview: decisionResult.decision === "HUMAN_REVIEW",
    reasoning: decisionResult.reasons.join("; "),
    confidenceScore:
      applyResult.appliedMemories.length > 0
        ? Math.max(
            ...applyResult.appliedMemories.map(m => m.confidence)
          )
        : 0,
    memoryUpdates: [],
    auditTrail: getAuditTrail()
  };
}
