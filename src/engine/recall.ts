import db from "../db/db";
import { addAudit } from "../db/audit";

export interface VendorMemory {
  id: number;
  vendor: string;
  pattern: string;
  targetField: string;
  confidence: number;
}

export function recallVendorMemory(
  vendor: string,
): VendorMemory[] {

  const stmt = db.prepare(`
    SELECT * FROM vendor_memory
    WHERE vendor = ?
  `);

  const memories = stmt.all(vendor) as VendorMemory[];
  addAudit(
  "recall",
  `Fetched ${memories.length} vendor memories for ${vendor}`
);

  

  return memories;
}
