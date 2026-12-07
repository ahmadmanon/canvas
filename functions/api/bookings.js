function cleanUrl(url) {
  return String(url || "").trim().replace(/\/+$/, "");
}

export async function onRequestGet({ env }) {
  const baseUrl = cleanUrl(env.SUPABASE_URL);
  if (!baseUrl || !env.SUPABASE_KEY) {
    return new Response(JSON.stringify({ error: "Missing SUPABASE_URL or SUPABASE_KEY" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const res = await fetch(`${baseUrl}/rest/v1/bookings?select=*`, {
    headers: {
      apikey: env.SUPABASE_KEY.trim(),
      Authorization: `Bearer ${env.SUPABASE_KEY.trim()}`,
    },
  });

  if (!res.ok) {
    const err = await res.text();
    return new Response(JSON.stringify({ error: err }), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  }

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
}

export async function onRequestPost({ request, env }) {
  try {
    const baseUrl = cleanUrl(env.SUPABASE_URL);
    if (!baseUrl || !env.SUPABASE_KEY) {
      return new Response(JSON.stringify({ error: "Missing SUPABASE_URL or SUPABASE_KEY" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body = await request.json();

    const res = await fetch(`${baseUrl}/rest/v1/bookings`, {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_KEY.trim(),
        Authorization: `Bearer ${env.SUPABASE_KEY.trim()}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        date: body.date,
        t: Number(body.t),
        h: Number(body.h || 2),
        service: body.service || "حجز",
        customer_name: body.customer_name,
        phone: body.phone,
        people: Number(body.people || 1),
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      return new Response(JSON.stringify({ error: err }), {
        status: res.status,
        headers: { "Content-Type": "application/json" },
      });
    }

    const data = await res.json();
    return new Response(JSON.stringify(data[0] || { ok: true }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
