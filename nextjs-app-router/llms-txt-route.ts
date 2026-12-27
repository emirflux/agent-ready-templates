// Place at: src/app/llms.txt/route.ts
export const dynamic = "force-static";

export function GET() {
  const body = `# Acme Corp

> One-sentence description of what your product or API does.

## Documentation
- [Quickstart](https://example.com/docs/quickstart): Get started in 5 minutes
- [API Reference](https://example.com/docs/api): REST endpoints and authentication
- [Pricing](https://example.com/pricing): Current plans and limits

## Optional
- [Full docs index](https://example.com/llms-full.txt): Extended plain-text reference
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
