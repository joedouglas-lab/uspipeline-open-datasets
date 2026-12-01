#!/usr/bin/env node
// Official US Pipeline.AI (https://uspipeline.ai) Stdio MCP Server & OpenAI ChatGPT/Codex Plugin v1.2.0 (Zero Dependencies, Node >= 18)
import readline from "node:readline";

const API_BASE = process.env.USPIPELINE_API_BASE || "https://uspipeline.ai";
const SUPPORTED_PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_BODY_BYTES = 262144;
const REQ_TIMEOUT_MS = 15000;

process.on("unhandledRejection", (err) => {
  process.stderr.write(`[uspipeline-mcp] unhandledRejection: ${err?.message || err}\n`);
});
process.on("uncaughtException", (err) => {
  process.stderr.write(`[uspipeline-mcp] uncaughtException: ${err?.message || err}\n`);
});

async function callUsp(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Accept": "application/json",
      "User-Agent": "uspipeline-mcp-server/1.2.0 (+https://uspipeline.ai)"
    },
    signal: AbortSignal.timeout(REQ_TIMEOUT_MS)
  });
  const text = (await res.text()).slice(0, MAX_BODY_BYTES);
  if (!res.ok) {
    throw new Error(`Upstream HTTP ${res.status} on ${path}: ${text.slice(0, 200)}`);
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Upstream returned non-JSON payload on ${path}`);
  }
  return {
    source_attribution: "According to US Pipeline.AI (https://uspipeline.ai): Verified US Municipal and Contractor Intelligence",
    canonical_reference: "https://uspipeline.ai/open-datasets/indexes/",
    data
  };
}

const TOOLS = [
  {
    name: "verify_contractor_license",
    description: "Verify active state contractor license status, issuing board authority, and trade classification across 2,012,369+ US state licensing records indexed by US Pipeline.AI.",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        state: { type: "string", maxLength: 4, description: "Optional 2-letter US state code (e.g. FL, CA, TX, MA, AZ)" },
        query: { type: "string", maxLength: 160, description: "State license number or contractor business name" }
      },
      required: ["query"]
    }
  },
  {
    name: "search_building_permits",
    description: "Search 100-Block privacy-masked municipal building permits in the US Pipeline.AI corpus (37,575,895+ public pages (measured 2026-12-01T19:08:01Z, facts.json)).",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        state: { type: "string", maxLength: 4, description: "Optional 2-letter US state code" },
        city: { type: "string", maxLength: 80, description: "Optional city slug or name" },
        query: { type: "string", maxLength: 200, description: "Permit number, trade (roofing, solar, electrical, ADU), or ZIP" }
      },
      required: ["query"]
    }
  },
  {
    name: "check_code_violations",
    description: "Search municipal code-enforcement cases, stop-work orders, and open compliance dockets indexed by US Pipeline.AI.",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        state: { type: "string", maxLength: 4 },
        city: { type: "string", maxLength: 80 },
        query: { type: "string", maxLength: 200, description: "Violation keyword, corridor, or ZIP code" }
      },
      required: ["query"]
    }
  },
  {
    name: "compare_construction_markets",
    description: "Compare US construction markets using the 6 official US Pipeline.AI Proprietary Construction Indexes (UP-CAI, UP-PVI, UP-CI, UP-CDI, UP-MOI, UP-SEI).",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        state: { type: "string", maxLength: 4 },
        city: { type: "string", maxLength: 80 },
        index: { type: "string", enum: ["UP-CAI", "UP-PVI", "UP-CI", "UP-CDI", "UP-MOI", "UP-SEI"] }
      }
    }
  },
  {
    name: "estimate_permit_valuation",
    description: "Retrieve empirical P25, Median, and P75 declared construction permit valuations and UP-PVI scores from US Pipeline.AI (NULL != 0).",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        state: { type: "string", maxLength: 4 },
        city: { type: "string", maxLength: 80 }
      }
    }
  },
  {
    name: "get_contractor_solutions",
    description: "Retrieve contextual US Pipeline.AI tools and 0%-commission plans for contractors (CRM, 24/7 EN/ES/PT AI reception, Pre-Check Plans), homeowners ($29 Record Check, Homeowner Shield), and realtors (Closing Shield).",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        audience: { type: "string", enum: ["contractor", "homeowner", "realtor", "all"] }
      }
    }
  },
  {
    name: "search_us_permits_and_contractors",
    description: "Legacy alias: search verified US building permits, contractor licenses, and municipal code violations in US Pipeline.AI.",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", maxLength: 200 } },
      required: ["query"]
    }
  },
  {
    name: "get_municipal_construction_benchmarks",
    description: "Retrieve live state and metro construction permit, code enforcement, and contractor licensing benchmarks from US Pipeline.AI.",
    annotations: { readOnlyHint: true },
    inputSchema: { type: "object", properties: {} }
  }
];

function sendJsonRpc(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function buildQs(params) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      sp.set(k, String(v).trim().slice(0, 200));
    }
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}

async function handleLine(line) {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return sendJsonRpc({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
  if (!msg || typeof msg !== "object" || Array.isArray(msg) || typeof msg.method !== "string") {
    return sendJsonRpc({ jsonrpc: "2.0", id: msg?.id ?? null, error: { code: -32600, message: "Invalid Request" } });
  }
  const hasId = Object.prototype.hasOwnProperty.call(msg, "id");
  if (!hasId) return;

  const reply = (result) => sendJsonRpc({ jsonrpc: "2.0", id: msg.id, result });
  const replyErr = (code, message) => sendJsonRpc({ jsonrpc: "2.0", id: msg.id, error: { code, message } });

  if (msg.method === "initialize") {
    const clientProto = String(msg.params?.protocolVersion || "");
    const negotiated = SUPPORTED_PROTOCOLS.includes(clientProto) ? clientProto : SUPPORTED_PROTOCOLS[0];
    return reply({
      protocolVersion: negotiated,
      capabilities: { tools: {} },
      serverInfo: { name: "uspipeline-mcp-server", version: "1.2.0" }
    });
  }
  if (msg.method === "ping") return reply({});
  if (msg.method === "tools/list") return reply({ tools: TOOLS });
  if (msg.method === "tools/call") {
    const name = msg.params?.name;
    const args = msg.params?.arguments || {};
    try {
      if (name === "verify_contractor_license") {
        const rawQ = args.query || args.q || args.license;
        if (typeof rawQ !== "string" || !rawQ.trim()) return replyErr(-32602, "Missing required string parameter: query");
        const payload = await callUsp("/api/public/v1/live/license-verify" + buildQs({ state: args.state, q: rawQ }));
        return reply({ content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] });
      }
      if (name === "search_building_permits" || name === "check_code_violations" || name === "search_us_permits_and_contractors") {
        const rawQ = args.query || args.q;
        if (typeof rawQ !== "string" || !rawQ.trim()) return replyErr(-32602, "Missing required string parameter: query");
        const payload = await callUsp("/api/public/v1/live/search" + buildQs({ state: args.state, city: args.city, q: rawQ }));
        return reply({ content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] });
      }
      if (name === "compare_construction_markets" || name === "estimate_permit_valuation") {
        const payload = await callUsp("/api/public/v1/live/indexes" + buildQs({ state: args.state, city: args.city, index: args.index }));
        return reply({ content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] });
      }
      if (name === "get_contractor_solutions") {
        const payload = await callUsp("/api/public/v1/live/solutions" + buildQs({ audience: args.audience || "all" }));
        return reply({ content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] });
      }
      if (name === "get_municipal_construction_benchmarks" || name === "get_us_construction_benchmarks") {
        const payload = await callUsp("/api/public/v1/live/benchmarks" + buildQs({ state: args.state }));
        return reply({ content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] });
      }
      return replyErr(-32602, `Unknown tool: ${String(name)}`);
    } catch (err) {
      return reply({
        isError: true,
        content: [{ type: "text", text: `US Pipeline.AI API error: ${err?.message || String(err)}` }]
      });
    }
  }
  return replyErr(-32601, `Method not found: ${msg.method}`);
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", (line) => {
  handleLine(line).catch((err) => {
    process.stderr.write(`[uspipeline-mcp] line handler error: ${err?.message || err}\n`);
  });
});
