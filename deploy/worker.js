/**
 * Cloudflare Worker — Triple-Mode Markdown Knowledge Server
 * Menyajikan file .md, /llms.txt, /manifest.json, dan /bundle.md langsung dari GitHub Raw
 * dengan header ramah-LLM (text/markdown; charset=utf-8) dan CORS terbuka.
 */

const ALLOWED_STATIC_PATHS = new Set([
  "README.md",
  "llms.txt",
  "manifest.json",
  "SKILL.md",
  "core/01-workflow-end-to-end.md",
  "core/02-rules-guards-boundaries.md",
  "core/03-data-reconciliation.md",
  "core/04-media-and-crop-sop.md",
  "core/05-browser-friction-playbook.md",
  "core/06-audit-and-recap-protocol.md",
  "prompts/00-master-kickoff-prompt.md",
  "prompts/01-preflight-check-prompt.md",
  "prompts/02-batch-input-prompt.md",
  "prompts/03-readonly-audit-prompt.md",
  "prompts/04-final-recap-prompt.md",
  "profiles/portal-profile.template.md",
  "profiles/example-membership-portal.md",
]);

const BUNDLE_ORDER = [
  "SKILL.md",
  "core/01-workflow-end-to-end.md",
  "core/02-rules-guards-boundaries.md",
  "core/03-data-reconciliation.md",
  "core/04-media-and-crop-sop.md",
  "core/05-browser-friction-playbook.md",
  "core/06-audit-and-recap-protocol.md",
];

function corsHeaders(contentType = "text/markdown; charset=utf-8", ttl = 300) {
  return {
    "Content-Type": contentType,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Cache-Control": `public, max-age=${ttl}`,
  };
}

function rawUrl(env, relPath) {
  const owner = env.GITHUB_OWNER || "YOUR_GITHUB_USERNAME";
  const repo = env.GITHUB_REPO || "web-db-uploader-kit";
  const branch = env.GITHUB_BRANCH || "main";
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${relPath}`;
}

async function fetchRaw(env, relPath) {
  const res = await fetch(rawUrl(env, relPath), {
    cf: { cacheTtl: Number(env.CACHE_TTL_SECONDS || 300), cacheEverything: true },
  });
  if (!res.ok) {
    throw new Error(`Upstream fetch failed for ${relPath}: ${res.status}`);
  }
  return res.text();
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders("text/plain") });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const url = new URL(request.url);
    const cleanPath = url.pathname
      .replace(/^\/+|\/+$/g, "")
      .replace(/^(auto-db|autodb)(?:\/|$)/i, "");
    const ttl = Number(env.CACHE_TTL_SECONDS || 300);

    try {
      // Root -> redirect or serve llms.txt
      // Redirect /auto-db atau /autodb tanpa trailing slash agar link relatif (./) di index.html tetap akurat
      if (/^\/(auto-db|autodb)$/i.test(url.pathname)) {
        return Response.redirect(`${url.origin}${url.pathname}/`, 301);
      }

      // Root: sajikan deploy/index.html untuk browser, dan llms.txt untuk fetch non-HTML
      if (cleanPath === "" || cleanPath === "index.html") {
        const accept = request.headers.get("Accept") || "";
        if (cleanPath === "index.html" || accept.includes("text/html")) {
          const html = await fetchRaw(env, "deploy/index.html");
          return new Response(html, { headers: corsHeaders("text/html; charset=utf-8", ttl) });
        }
        const text = await fetchRaw(env, "llms.txt");
        return new Response(text, { headers: corsHeaders("text/plain; charset=utf-8", ttl) });
      }

      // Single-fetch concatenated bundle for LLMs
      if (cleanPath === "bundle.md") {
        const parts = await Promise.all(
          BUNDLE_ORDER.map(async (p) => `<!-- SOURCE: ${p} -->\n` + (await fetchRaw(env, p)))
        );
        return new Response(parts.join("\n\n---\n\n"), {
          headers: corsHeaders("text/markdown; charset=utf-8", ttl),
        });
      }

      if (!ALLOWED_STATIC_PATHS.has(cleanPath)) {
        return new Response("Not Found. See /llms.txt or /manifest.json", {
          status: 404,
          headers: corsHeaders("text/plain; charset=utf-8", 60),
        });
      }

      const body = await fetchRaw(env, cleanPath);
      const ctype = cleanPath.endsWith(".json")
        ? "application/json; charset=utf-8"
        : cleanPath.endsWith(".txt")
        ? "text/plain; charset=utf-8"
        : "text/markdown; charset=utf-8";

      return new Response(body, { headers: corsHeaders(ctype, ttl) });
    } catch (err) {
      return new Response(`Error: ${err.message}`, {
        status: 502,
        headers: corsHeaders("text/plain; charset=utf-8", 30),
      });
    }
  },
};
