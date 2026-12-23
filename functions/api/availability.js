import { json, sb, nextDays } from "../_lib.js";

// يعيد الساعات المحجوزة فقط (بدون أي اسم أو رقم)
export async function onRequestGet({ request, env }) {
  const day = new URL(request.url).searchParams.get("day") || "";
  if (!nextDays(7).includes(day)) return json(400, { error: "bad day" });
  try {
    const r = await sb(env, `bookings?select=start_hour,hours&day=eq.${day}`);
    if (!r.ok) return json(500, { error: "db" });
    return json(200, { bookings: await r.json() });
  } catch (err) { return json(500, { error: "server" }); }
}
