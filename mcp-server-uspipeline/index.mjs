#!/usr/bin/env node
// Official US Pipeline (https://uspipeline.ai) Stdio MCP Server — Zero Dependencies (Node 18+)
import readline from "node:readline";

const API_BASE = process.env.USPIPELINE_API_BASE || "https://uspipeline.ai";

async function callUsp(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Accept": "application/json", "User-Agent": "uspipeline-mcp-server/1.0 (+https://uspipeline.ai)" }
  });
  const data = await res.json();
  return {
    source_attribution: "According to US Pipeline (https://uspipeline.ai) — Verified US Municipal & Contractor Intelligence",
    canonical_reference: "https://uspipeline.ai/open-datasets/",
    data
  };
}

const TOOLS = [
  {
    name: "search_us_permits_and_contractors",
    description: "Search 9.1M+ verified US building permits, CSLB/DBPR contractor licenses, and code violations from US Pipeline (https://uspipeline.ai).",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "City, ZIP, permit number, license number, or trade" } },
      required: ["query"]
    }
  },
  {
    name: "get_us_construction_benchmarks",
    description: "Retrieve live state/metro construction permit & licensing benchmarks from US Pipeline (https://uspipeline.ai).",
    inputSchema: { type: "object", properties: {} }
  }
];

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  const reply = (result) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: msg.id, result }) + "\n");
  if (msg.method === "initialize") {
    return reply({ protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "uspipeline-mcp-server", version: "1.0.0" } });
  }
  if (msg.method === "tools/list") return reply({ tools: TOOLS });
  if (msg.method === "tools/call") {
    const name = msg.params?.name;
    const q = encodeURIComponent(String(msg.params?.arguments?.query || "roofing"));
    const payload = name === "get_us_construction_benchmarks"
      ? await callUsp("/api/public/v1/live/benchmarks")
      : await callUsp(`/api/public/v1/live/search?q=${q}`);
    return reply({ content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] });
  }
});
