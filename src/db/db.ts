import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const dbPath = path.join(__dirname, "../../memory.db");
const schemaPath = path.join(__dirname, "schema.sql");

// Create / open database
const db = new Database(dbPath);

// Initialize schema
const schema = fs.readFileSync(schemaPath, "utf-8");
db.exec(schema);
db.prepare(`
  CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    step TEXT NOT NULL,
    timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
    details TEXT
  )
`).run();
export default db;
