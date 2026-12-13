
import { Nebula } from "../src/nebula.js";
import assert from "node:assert";
const neb = new Nebula();
neb.node("a","agent"); neb.event("a","b","call"); neb.event("a","c","call");
assert.equal(neb.hottest(1)[0].id, "a");
assert.equal(neb.edges("a").length, 2);
console.log("nebula tests pass");
