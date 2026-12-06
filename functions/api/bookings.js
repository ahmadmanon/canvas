export async function onRequestGet({ env }) {
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/bookings?select=*`, {
    headers: {
      apikey: env.SUPABASE_KEY,
      Authorization: `Bearer ${env.SUPABASE_KEY}`,
    },
  });

  if (!res.ok) {
    const err = await res.text();
    return new Response(JSON.stringify({ error: err }), { status: res.status });
  }

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
}

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();

    const res = await fetch(`${env.SUPABASE_URL}/rest/v1/bookings`, {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_KEY,
        Authorization: `Bearer ${env.SUPABASE_KEY}`,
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
      return new Response(JSON.stringify({ error: err }), { status: res.status });
    }

    const data = await res.json();
    return new Response(JSON.stringify(data[0] || { ok: true }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
