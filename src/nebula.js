
// Nebula: see your whole AI fleet as one constellation.
// Agents, tools, memory, and approvals as nodes; every event an edge.
// Ingest events, then ask what is connected to what and what is hot.
export class Nebula {
  constructor() { this.nodes = new Map(); this.events = []; }
  node(id, kind, label) {
    const nd = { id, kind, label: label || id, heat: 0 };
    this.nodes.set(id, nd); return nd;
  }
  event(from, to, kind) {
    const e = { from, to, kind, at: new Date().toISOString() };
    this.events.push(e);
    for (const id of [from, to]) {
      const nd = this.nodes.get(id) || this.node(id, "unknown");
      nd.heat++;
    }
    return e;
  }
  hottest(limit = 5) {
    return [...this.nodes.values()].sort((a,b) => b.heat - a.heat).slice(0, limit);
  }
  edges(id) { return this.events.filter(e => e.from === id || e.to === id); }
}
