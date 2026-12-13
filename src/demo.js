
import { Nebula } from "./nebula.js";
const neb = new Nebula();
neb.node("agent", "agent", "Web agent");
neb.node("siteguard", "shield", "SiteGuard");
neb.node("veritas", "evidence", "Veritas");
neb.node("guard", "approval", "Helmian Guard");
neb.event("agent", "siteguard", "screened");
neb.event("agent", "veritas", "evidence-check");
neb.event("agent", "guard", "approval-request");
neb.event("guard", "siteguard", "approved-write");
console.log("Nebula demo: hottest nodes");
for (const nd of neb.hottest()) console.log(` ${nd.label} (${nd.kind}) heat ${nd.heat}`);
console.log(" edges touching agent:", neb.edges("agent").length);
