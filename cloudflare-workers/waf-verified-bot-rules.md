# Cloudflare WAF: Separate Verified AI Agents from Bulk Scrapers

Why: Many sites allow crawling in `robots.txt` while their WAF returns `HTTP 403` to AI readers on docs and product pages.

## Rule 1 — Allow Verified AI Search & Fetch Bots on Public Read Routes
In **Security → WAF → Custom rules**, create a `Skip` rule (skip Bot Fight Mode / Managed Challenge only on public GET pages):

```text
(cf.client.bot and http.request.method eq "GET" and (
  starts_with(http.request.uri.path, "/docs") or
  starts_with(http.request.uri.path, "/products") or
  http.request.uri.path eq "/llms.txt" or
  starts_with(http.request.uri.path, "/.well-known/")
))
```

## Rule 2 — Keep Sensitive Endpoints Protected
Never relax WAF/rate limits on `/checkout`, `/api/auth`, `/admin`, or `/account`.

## Rule 3 — Verify `robots.txt` Matches Edge Behavior
If you explicitly block training crawlers (`GPTBot`, `CCBot`), do it consistently in both `robots.txt` and WAF rules while keeping search/fetch bots (`OAI-SearchBot`, `PerplexityBot`, `Claude-User`) readable if you want citations.
