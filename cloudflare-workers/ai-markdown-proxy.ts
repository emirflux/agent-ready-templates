/**
 * Cloudflare Worker: Negotiate `Accept: text/markdown` and serve `/llms.txt`
 * without altering normal browser HTML responses.
 */
export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const accept = request.headers.get("accept") || "";

    if (url.pathname === "/llms.txt") {
      return new Response(
        `# Example Site\n\n> Replace with your concise summary.\n\n## Key Pages\n- [Docs](${url.origin}/docs): Technical reference\n- [Pricing](${url.origin}/pricing): Plans and pricing\n`,
        {
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }
      );
    }

    const originRes = await fetch(request);

    // Example pass-through with Vary: Accept so CDNs cache HTML & Markdown separately
    if (accept.includes("text/markdown")) {
      const headers = new Headers(originRes.headers);
      headers.set("Vary", "Accept");
      const contentType = headers.get("content-type") || "";
      if (contentType.includes("text/html")) {
        const html = await originRes.text();
        const plain = html
          .replace(/<script[\s\S]*?<\/script>/gi, " ")
          .replace(/<style[\s\S]*?<\/style>/gi, " ")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.delete("Content-Length");
        return new Response(`# Extracted Content\n\n${plain}\n`, {
          status: originRes.status,
          headers,
        });
      }
    }

    return originRes;
  },
};
