import PocketBase from "pocketbase";

/** Runtime (not build-time) PocketBase URL; internal Docker network in prod */
export function pocketbaseUrl() {
  return (process.env.POCKETBASE_URL ?? "http://127.0.0.1:8090").replace(/\/$/, "");
}

/** Server-side client */
export function serverPb() {
  return new PocketBase(pocketbaseUrl());
}
