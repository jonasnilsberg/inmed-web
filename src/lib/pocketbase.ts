import PocketBase from "pocketbase";

/** Server-side client (internal Docker network in prod) */
export function serverPb() {
  return new PocketBase(import.meta.env.POCKETBASE_URL ?? "http://127.0.0.1:8090");
}
