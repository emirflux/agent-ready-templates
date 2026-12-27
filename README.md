<div align="center">

<p><strong>English</strong> · <a href="README.zh-CN.md">简体中文</a> · <a href="https://ornitorank.me/arena">Verify Live</a></p>

# agent-ready-templates

**Copy-paste production templates to make any website readable by AI agents.**

Drop-in `Accept: text/markdown` negotiation, `/llms.txt`, `/.well-known/ucp`, A2A `agent-card.json`, `Product` JSON-LD, and `robots.txt` / WAF rules across **Next.js, Cloudflare Workers, Shopify, Express & FastAPI**.

[![License: MIT](https://img.shields.io/badge/License-MIT-6d38f5.svg)](LICENSE)
[![Verified](https://github.com/emirflux/agent-ready-templates/actions/workflows/ci.yml/badge.svg)](https://github.com/emirflux/agent-ready-templates/actions/workflows/ci.yml)

</div>

---

## Template Index (Bookmark & Copy-Paste)

| Stack | File | What It Adds |
| :--- | :--- | :--- |
| **Next.js App Router** | [`nextjs-app-router/middleware.ts`](nextjs-app-router/middleware.ts) | `Accept: text/markdown` rewrite middleware (`Vary: Accept`) |
| **Next.js App Router** | [`nextjs-app-router/llms-txt-route.ts`](nextjs-app-router/llms-txt-route.ts) | Static `/llms.txt` route handler |
| **Next.js App Router** | [`nextjs-app-router/ucp-route.ts`](nextjs-app-router/ucp-route.ts) | Static `/.well-known/ucp` manifest route |
| **Next.js App Router** | [`nextjs-app-router/ProductJsonLd.tsx`](nextjs-app-router/ProductJsonLd.tsx) | Escaped `Product` + `Offer` JSON-LD component |
| **Cloudflare Workers** | [`cloudflare-workers/ai-markdown-proxy.ts`](cloudflare-workers/ai-markdown-proxy.ts) | Edge proxy returning Markdown + `/llms.txt` |
| **Cloudflare WAF** | [`cloudflare-workers/waf-verified-bot-rules.md`](cloudflare-workers/waf-verified-bot-rules.md) | Allow verified AI search bots while separating scrapers |
| **Shopify Liquid** | [`shopify-liquid/product-jsonld.liquid`](shopify-liquid/product-jsonld.liquid) | Drop-in `Product` + `Offer` JSON-LD snippet |
| **Shopify Liquid** | [`shopify-liquid/page.llms-txt.liquid`](shopify-liquid/page.llms-txt.liquid) | Dynamic `/llms.txt` Liquid template |
| **Express (Node)** | [`express-node/agent-middleware.mjs`](express-node/agent-middleware.mjs) | Zero-dep `/llms.txt`, `/.well-known/ucp` & Markdown middleware |
| **FastAPI (Python)** | [`fastapi-python/agent_routes.py`](fastapi-python/agent_routes.py) | Router for `/llms.txt`, `/.well-known/ucp` & A2A Agent Card |
| **Protocols** | [`protocols/llms.txt`](protocols/llms.txt) | Starter `/llms.txt` |
| **Protocols** | [`protocols/ucp-manifest.json`](protocols/ucp-manifest.json) | Starter `/.well-known/ucp` JSON manifest |
| **Protocols** | [`protocols/agent-card.json`](protocols/agent-card.json) | Starter A2A `/.well-known/agent-card.json` |
| **Protocols** | [`protocols/robots-ai.txt`](protocols/robots-ai.txt) | `robots.txt` separating search bots from training crawlers |

## Verify Locally
```bash
node scripts/verify.mjs
```

## Test Your Site After Deploying
- **Free Side-by-Side Comparison:** [ornitorank.me/arena](https://ornitorank.me/arena)
- **Self-Hosted Tracker (MIT):** [`open-profound`](https://github.com/emirflux/open-profound)
- **Fast Rust HTML Reader & MCP:** [`slimdom`](https://github.com/emirflux/slimdom)

## License

[MIT License](LICENSE)
