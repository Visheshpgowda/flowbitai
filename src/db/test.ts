import db from "./db";

// Insert sample memory
const stmt = db.prepare(`
  INSERT INTO vendor_memory (vendor, pattern, targetField, confidence)
  VALUES (?, ?, ?, ?)
`);

stmt.run(
  "Supplier GmbH",
  "Leistungsdatum",
  "serviceDate",
  0.6
);

// Read memory
const rows = db.prepare(`SELECT * FROM vendor_memory`).all();
console.log(rows);
