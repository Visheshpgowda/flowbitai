import db from "../db/db";
import { learn } from "../engine/learn";

// simulate human approval
learn(db, 1, true);

// simulate human rejection
learn(db, 1, false);

const mem = db
  .prepare("SELECT * FROM vendor_memory WHERE id = 1")
  .get();

console.log("Updated Memory:", mem);
