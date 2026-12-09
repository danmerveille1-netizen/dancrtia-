const APP_VERSION = "3.0.0";

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const cors = {
    "Access-Control-Allow-Origin": url.origin,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };

  if (request.method === "OPTIONS") return new Response(null, { headers: cors });

  if (url.pathname === "/api/health" && request.method === "GET") {
    return Response.json({
      status: "ok",
      app: "DANCRT IA",
      version: APP_VERSION,
      server: "Cloudflare Pages Functions",
      storageConfigured: false,
      aiProviderConfigured: Boolean(env.AI_PROVIDER_URL && env.AI_PROVIDER_KEY)
    }, { headers: cors });
  }

  if (url.pathname === "/api/config" && request.method === "GET") {
    return Response.json({
      app: "DANCRT IA",
      version: APP_VERSION,
      durationLimitSeconds: 1200,
      features: {
        humanPhotorealisticCharacters: "requires_external_provider",
        aiVideoGeneration: "requires_external_provider",
        aiVoices: "requires_external_provider",
        lipSync: "requires_external_provider",
        projectCloudStorage: "not_enabled_yet"
      }
    }, { headers: cors });
  }

  if (url.pathname.startsWith("/api/projects")) {
    return Response.json({
      error: "Project storage is not enabled. Configure authentication and a private database before enabling project saving."
    }, { status: 501, headers: cors });
  }

  return Response.json({ error: "Not found" }, { status: 404, headers: cors });
}
