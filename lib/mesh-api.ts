export type MeshResult = {
  response: Response;
  data: Record<string, unknown>;
};

function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("supabase_environment_not_configured");
  return { url, key };
}

export async function meshRequest(
  route: string,
  options: {
    method?: "GET" | "POST";
    token?: string;
    body?: Record<string, unknown>;
    idempotencyKey?: string;
  } = {},
): Promise<MeshResult> {
  const { url, key } = config();
  const headers = new Headers({ apikey: key, "Content-Type": "application/json" });
  if (options.token) headers.set("Authorization", `Bearer ${options.token}`);
  if (options.idempotencyKey) headers.set("idempotency-key", options.idempotencyKey);
  const response = await fetch(`${url}/functions/v1/mesh-control-plane/${route}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });
  let data: Record<string, unknown> = {};
  try {
    data = await response.json() as Record<string, unknown>;
  } catch {
    data = { ok: false, error: { code: "invalid_upstream_response" } };
  }
  return { response, data };
}

export function supabaseAuthUrl(path: string) {
  const { url } = config();
  return `${url}/auth/v1/${path}`;
}

export function supabasePublishableKey() {
  return config().key;
}
