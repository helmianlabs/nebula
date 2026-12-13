
import { Nebula } from "./nebula.js";
const neb = new Nebula();
neb.node("cora", "agent", "Cora");
neb.node("forge-tms", "product", "Forge TMS");
neb.node("scribe", "memory", "Scribe memory");
neb.node("guard", "approval", "Helmian Guard");
neb.event("cora", "forge-tms", "dispatch");
neb.event("cora", "scribe", "recall");
neb.event("cora", "guard", "approval-request");
neb.event("guard", "forge-tms", "approved-write");
console.log("Nebula demo: hottest nodes");
for (const nd of neb.hottest()) console.log(` ${nd.label} (${nd.kind}) heat ${nd.heat}`);
console.log(" edges touching cora:", neb.edges("cora").length);
