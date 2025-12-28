import { Database } from "better-sqlite3";
import { addAudit } from "../db/audit";
interface VendorMemoryRow {
  confidence: number;
  successCount: number;
  failureCount: number;
}



export function learn(
  db: Database,
  memoryId: number,
  wasApproved: boolean
) {
  const memory = db
  .prepare("SELECT confidence, successCount, failureCount FROM vendor_memory WHERE id = ?")
  .get(memoryId) as VendorMemoryRow | undefined;

if (!memory) return;

  let newConfidence = memory.confidence;

  if (wasApproved) {
    newConfidence = Math.min(0.95, newConfidence + 0.1);
  } else {
    newConfidence = Math.max(0.1, newConfidence - 0.2);
  }

  db.prepare(
    `
    UPDATE vendor_memory
    SET confidence = ?, 
        successCount = successCount + ?, 
        failureCount = failureCount + ?,
        updatedAt = CURRENT_TIMESTAMP
    WHERE id = ?
  `
  ).run(
    newConfidence,
    wasApproved ? 1 : 0,
    wasApproved ? 0 : 1,
    memoryId
  );

  addAudit(
    "learn",
    `Memory ${memoryId} ${
      wasApproved ? "reinforced" : "penalized"
    }, confidence now ${newConfidence}`
  );
}
