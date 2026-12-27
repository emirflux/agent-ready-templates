import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const REQUIRED = [
  "nextjs-app-router/middleware.ts",
  "nextjs-app-router/llms-txt-route.ts",
  "nextjs-app-router/ucp-route.ts",
  "nextjs-app-router/ProductJsonLd.tsx",
  "cloudflare-workers/ai-markdown-proxy.ts",
  "cloudflare-workers/waf-verified-bot-rules.md",
  "shopify-liquid/product-jsonld.liquid",
  "shopify-liquid/page.llms-txt.liquid",
  "express-node/agent-middleware.mjs",
  "fastapi-python/agent_routes.py",
  "protocols/llms.txt",
  "protocols/ucp-manifest.json",
  "protocols/agent-card.json",
  "protocols/robots-ai.txt",
];

let failed = 0;
for (const rel of REQUIRED) {
  const full = path.resolve(process.cwd(), rel);
  if (!fs.existsSync(full) || fs.statSync(full).size < 40) {
    console.error(`FAIL missing or too small: ${rel}`);
    failed += 1;
    continue;
  }
  if (rel.endsWith(".json")) {
    try {
      JSON.parse(fs.readFileSync(full, "utf8"));
      console.log(`OK JSON  ${rel}`);
    } catch (err) {
      console.error(`FAIL JSON ${rel}: ${err.message}`);
      failed += 1;
    }
  } else if (rel.endsWith(".mjs")) {
    execFileSync(process.execPath, ["--check", full]);
    console.log(`OK MJS   ${rel}`);
  } else {
    console.log(`OK FILE  ${rel}`);
  }
}

if (failed > 0) {
  process.exit(1);
}
console.log(`\nVerified ${REQUIRED.length}/${REQUIRED.length} templates.`);
