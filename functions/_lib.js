// ============ إعدادات قاعدة البيانات ============
// الطريقة الأفضل: اترك هذين السطرين فارغين، وضع القيم في لوحة Cloudflare (Variables and Secrets).
// إن أردت لصقهما هنا: ضع المفتاح السري هنا فقط (لا تضعه أبدًا في public/index.html)،
// واجعل مستودع GitHub خاصًا (Private).
const SUPABASE_URL = "";         // مثال: "https://abcdxyz.supabase.co"
const SUPABASE_SECRET_KEY = "";  // المفتاح السري (Secret key)
// ===============================================

export const json = (s, o) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export function sb(env, path, init = {}) {
  const url = String(env.SUPABASE_URL || SUPABASE_URL || "").trim(), key = String(env.SUPABASE_SECRET_KEY || SUPABASE_SECRET_KEY || "").trim();
  if (!url || !key) throw new Error("missing env");
  const headers = { apikey: key, "Content-Type": "application/json", ...(init.headers || {}) };
  if (!key.startsWith("sb_")) headers.Authorization = "Bearer " + key; // المفاتيح القديمة (JWT) فقط
  return fetch(url.replace(/\/$/, "") + "/rest/v1/" + path, { ...init, headers });
}

export function nowSY() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Damascus", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: +p.hour };
}

export function nextDays(n) {
  const t = new Date(nowSY().date + "T00:00:00Z"), out = [];
  for (let i = 0; i < n; i++) out.push(new Date(t.getTime() + i * 864e5).toISOString().slice(0, 10));
  return out;
}
