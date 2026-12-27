// Place at: src/app/.well-known/ucp/route.ts
// Note: Publishing a manifest enables discovery — verify live checkout separately.
export const dynamic = "force-static";

export function GET() {
  const manifest = {
    ucp: {
      version: "2026-01-11",
      services: {
        "dev.ucp.shopping": {
          version: "2026-01-11",
          spec: "https://ucp.dev/specification/overview",
          rest: {
            schema: "https://example.com/api/ucp/openapi.json",
            endpoint: "https://example.com/api/ucp/v1",
          },
        },
      },
      capabilities: [
        {
          name: "dev.ucp.shopping.checkout",
          version: "2026-01-11",
        },
      ],
    },
  };

  return Response.json(manifest, {
    headers: {
      "Cache-Control": "public, max-age=3600",
    },
  });
}
