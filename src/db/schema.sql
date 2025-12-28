-- Vendor-specific learned rules
CREATE TABLE IF NOT EXISTS vendor_memory (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  vendor TEXT NOT NULL,
  pattern TEXT NOT NULL,
  targetField TEXT NOT NULL,
  confidence REAL NOT NULL,
  successCount INTEGER DEFAULT 0,
  failureCount INTEGER DEFAULT 0,
  createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
  updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Resolution history (audit / anti-poisoning)
CREATE TABLE IF NOT EXISTS resolution_memory (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  memoryId INTEGER,
  outcome TEXT CHECK(outcome IN ('approved', 'rejected')),
  timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(memoryId) REFERENCES vendor_memory(id)
);
