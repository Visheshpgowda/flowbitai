import { DecisionResult } from "./types";
import { addAudit } from "../db/audit";

export function decide(
  normalizedInvoice: any,
  appliedMemories: any[]
): DecisionResult {
  const reasons: string[] = [];

  // Rule 1: mandatory fields
  if (!normalizedInvoice.invoiceNumber) {
    reasons.push("Missing invoice number");
  }

  if (!normalizedInvoice.fields?.serviceDate) {
    reasons.push("Missing service date");
  }

  // Rule 2: low confidence memories
  for (const mem of appliedMemories) {
    if (mem.confidence < 0.7) {
      reasons.push(
        `Low confidence memory used (${mem.pattern}, ${mem.confidence})`
      );
    }
  }

  const decision =
    reasons.length > 0 ? "HUMAN_REVIEW" : "AUTO_APPROVE";

  // 🔍 AUDIT (this is required)
  addAudit(
    "decide",
    decision === "AUTO_APPROVE"
      ? "Invoice auto-approved"
      : `Escalated for human review: ${reasons.join("; ")}`
  );

  return {
    decision,
    reasons,
  };
}
