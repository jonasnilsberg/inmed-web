import type { APIRoute } from "astro";
import { pocketbaseUrl } from "@/lib/pocketbase";

// Same-origin proxy: browser -> /pb/api/* -> PocketBase (internal network). Dashboard (/_/) is not proxied.
export const prerender = false;

// Superuser API (login etc.) only via SSH tunnel to PocketBase, never through the public site.
// Match by name and by its fixed collection id; normalise to defeat encoding/case/slash tricks.
const SUPERUSERS = ["_superusers", "pbc_3142635823"];
function isBlocked(path: string) {
  let p = path;
  try { p = decodeURIComponent(p); } catch { return true; }
  p = p.toLowerCase();
  return SUPERUSERS.some((s) => p.includes(s));
}

const FORWARD = ["authorization", "content-type", "accept", "accept-language"];

export const ALL: APIRoute = async ({ request, params, clientAddress }) => {
  const path = params.path ?? "";
  if (!path.startsWith("api/") || isBlocked(path)) return new Response("Not found", { status: 404 });

  const url = new URL(request.url);
  const target = `${pocketbaseUrl()}/${path}${url.search}`;
  const headers = new Headers();
  for (const h of FORWARD) {
    const v = request.headers.get(h);
    if (v) headers.set(h, v);
  }
  // Behind Dokploy/Traefik the socket peer is the proxy; Traefik appends the real client IP last.
  const xff = request.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  headers.set("x-forwarded-for", xff?.length ? xff[xff.length - 1] : clientAddress);

  const hasBody = !["GET", "HEAD"].includes(request.method);
  const res = await fetch(target, {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
  });
  const out = new Headers();
  for (const h of ["content-type", "cache-control"]) {
    const v = res.headers.get(h);
    if (v) out.set(h, v);
  }
  return new Response(res.body, { status: res.status, headers: out });
};
