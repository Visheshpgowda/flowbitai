import { recallVendorMemory } from "./recall";

const auditTrail: any[] = [];

const memories = recallVendorMemory("Supplier GmbH");

console.log("Memories:", memories);
console.log("Audit:", auditTrail);
