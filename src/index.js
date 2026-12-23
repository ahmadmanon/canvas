import { onRequestGet as availability } from "../functions/api/availability.js";
import { onRequestPost as book } from "../functions/api/book.js";
import { json } from "../functions/_lib.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/availability") {
      return request.method === "GET" ? availability({ request, env }) : json(405, { error: "method" });
    }
    if (pathname === "/api/book") {
      return request.method === "POST" ? book({ request, env }) : json(405, { error: "method" });
    }
    if (pathname.startsWith("/api/")) return json(404, { error: "not found" });
    return env.ASSETS.fetch(request);
  },
};
