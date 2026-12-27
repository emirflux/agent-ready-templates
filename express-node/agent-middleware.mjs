/**
 * Zero-dependency Express middleware for `/llms.txt`, `/.well-known/ucp`,
 * and `Accept: text/markdown` content negotiation.
 */
export function createAgentReadyRouter({
  siteName = "Example App",
  origin = "https://example.com",
  summary = "Concise product and API summary.",
  markdownByPath = {},
} = {}) {
  return function agentReadyMiddleware(req, res, next) {
    const path = req.path;

    if (path === "/llms.txt") {
      res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=3600");
      res.send(
        `# ${siteName}\n\n> ${summary}\n\n## Key Pages\n- [Docs](${origin}/docs)\n- [Pricing](${origin}/pricing)\n`
      );
      return;
    }

    if (path === "/.well-known/ucp") {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.json({
        ucp: {
          version: "2026-01-11",
          services: {
            "dev.ucp.shopping": {
              version: "2026-01-11",
              rest: { endpoint: `${origin}/api/ucp/v1` },
            },
          },
        },
      });
      return;
    }

    const accept = String(req.headers?.accept || "");
    if (accept.includes("text/markdown") && markdownByPath[path]) {
      res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      res.setHeader("Vary", "Accept");
      res.send(markdownByPath[path]);
      return;
    }

    next();
  };
}
