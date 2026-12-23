import { json, sb, nowSY, nextDays } from "../_lib.js";

const SERVICES = { "حجز مقعد": 2, "حجز الصالة كاملة": 2 };

export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json(400, { error: "بيانات غير صحيحة" }); }
  if (b.website) return json(200, { ok: true }); // فخ للبوتات
  const name = String(b.name || "").trim(), phone = String(b.phone || "").trim(), service = String(b.service || "");
  const people = parseInt(b.people, 10), start = parseInt(b.start, 10), day = String(b.day || "");
  const hours = SERVICES[service], now = nowSY();
  const bad = !hours || name.length < 2 || name.length > 60 || !/^[0-9+ -]{7,15}$/.test(phone) ||
    !(people >= 1 && people <= 50) || !Number.isInteger(start) || start < 12 || start + hours > 23 ||
    !nextDays(7).includes(day) || (day === now.date && start <= now.hour);
  if (bad) return json(400, { error: "بيانات غير صحيحة" });
  try {
    const r = await sb(env, "bookings", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ day, start_hour: start, hours, name, phone, service, people }) });
    if (r.status === 201) return json(200, { ok: true });
    if (r.status === 409) {
      const t = await r.text();
      return json(409, { error: t.includes("one_per_phone_day") ? "لديك حجز في هذا اليوم مسبقًا." : "عذرًا، هذا الوقت حُجز للتو." });
    }
        console.error("supabase status", r.status, await r.text());
    return json(500, { error: `تعذر حفظ الحجز (رمز ${r.status})` });
  } catch (err) { console.error(String(err)); return json(500, { error: "تعذر حفظ الحجز (الإعدادات ناقصة أو غير صحيحة)" }); }
}
