import db from "./db";

export function addAudit(step: string, details: string) {
  db.prepare(
    `
    INSERT INTO audit_log (step, details)
    VALUES (?, ?)
  `
  ).run(step, details);
}

export function getAuditTrail() {
  return db
    .prepare("SELECT step, timestamp, details FROM audit_log ORDER BY id")
    .all();
}
