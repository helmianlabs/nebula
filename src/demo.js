
import { Nebula } from "./nebula.js";
const neb = new Nebula();
neb.node("nebula", "suite", "Nebula");
for (const [id,label] of [["visitor","Visitor"],["agent","Web agent"],["site","Customer site"]])
  neb.node(id, "actor", label);
neb.event("visitor", "nebula", "injection-blocked");
neb.event("visitor", "nebula", "secret-fishing-blocked");
neb.event("agent", "nebula", "swarm-throttled");
neb.event("nebula", "site", "approved-write");
console.log("Nebula demo: attacks stopped");
for (const e of neb.events) console.log(` ${e.from} -> ${e.to}  ${e.kind}`);
console.log(" hottest:", neb.hottest(1)[0].label);
