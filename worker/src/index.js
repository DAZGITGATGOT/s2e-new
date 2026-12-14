// Sun 2 Energy roof API (Cloudflare Worker). Keys live only in Worker secrets.
// Routes: GET /api/addresses?postcode=  |  GET /api/roof?lat=&lng=
const PC = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim());
    const cors = {
      "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : allowed[0],
      "Vary": "Origin",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    };
    const json = (obj, status = 200, extra = {}) =>
      new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors, ...extra } });

    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "GET") return json({ error: "method" }, 405);
    if (origin && !allowed.includes(origin)) return json({ error: "origin" }, 403);

    const url = new URL(req.url);
    const ip = req.headers.get("CF-Connecting-IP") || "unknown";
    const day = new Date().toISOString().slice(0, 10);

    // per-IP hourly limit (KV is eventually consistent: a soft limit, the daily caps are the backstop)
    const hour = new Date().toISOString().slice(0, 13);
    if (!(await bump(env, `ip:${ip}:${hour}`, Number(env.PER_IP_PER_HOUR || 30), 3700)))
      return json({ error: "rate_limited" }, 429);

    try {
      if (url.pathname === "/api/addresses") return await addresses(url, env, day, json);
      if (url.pathname === "/api/roof") return await roof(url, env, day, json);
      return json({ error: "not_found" }, 404);
    } catch (e) {
      return json({ error: "upstream" }, 502);
    }
  },
};

// counts a hit; false once the limit is passed
async function bump(env, key, limit, ttl) {
  const n = Number(await env.S2E_KV.get(key)) || 0;
  if (n >= limit) return false;
  await env.S2E_KV.put(key, String(n + 1), { expirationTtl: ttl });
  return true;
}

async function cached(env, key, ttl, make) {
  const hit = await env.S2E_KV.get(key, "json");
  if (hit) return { data: hit, cached: true };
  const data = await make();
  if (data) await env.S2E_KV.put(key, JSON.stringify(data), { expirationTtl: ttl });
  return { data, cached: false };
}

async function addresses(url, env, day, json) {
  const pc = (url.searchParams.get("postcode") || "").trim().toUpperCase();
  if (!PC.test(pc)) return json({ error: "bad_postcode" }, 400);
  const norm = pc.replace(/\s+/g, "");
  // NB: check the provider's licence terms on caching results before launch.
  const r = await cached(env, `addr:${norm}`, 60 * 60 * 24 * 30, async () => {
    if (!(await bump(env, `cap:addr:${day}`, Number(env.DAILY_ADDRESS_CAP || 500), 90000))) return { capped: true };
    const res = await fetch(`https://api.ideal-postcodes.co.uk/v1/postcodes/${norm}?api_key=${env.IDEAL_POSTCODES_KEY}`);
    if (res.status === 404) return { postcode: pc, addresses: [] };   // not charged
    if (!res.ok) throw new Error("addr");
    const d = await res.json();
    return {
      postcode: pc,
      // each address carries its own coordinates (rooftop-level), so no separate geocoding call is needed
      addresses: (d.result || []).map(a => ({
        line: [a.line_1, a.line_2, a.line_3].filter(Boolean).join(", "),
        town: a.post_town,
        lat: a.latitude, lng: a.longitude,
      })),
    };
  });
  if (r.data && r.data.capped) return json({ error: "daily_cap" }, 503);
  return json(r.data, 200, { "Cache-Control": "public, max-age=3600" });
}

async function roof(url, env, day, json) {
  const lat = Number(url.searchParams.get("lat")), lng = Number(url.searchParams.get("lng"));
  // rough UK bounding box: stops the key being used for anywhere else in the world
  if (!(lat > 49.8 && lat < 60.9 && lng > -8.7 && lng < 1.9)) return json({ error: "bad_location" }, 400);
  const key = `roof:${lat.toFixed(5)},${lng.toFixed(5)}`;
  const r = await cached(env, key, 60 * 60 * 24 * 30, async () => {
    if (!(await bump(env, `cap:solar:${day}`, Number(env.DAILY_SOLAR_CAP || 300), 90000))) return { capped: true };
    const u = `https://solar.googleapis.com/v1/buildingInsights:findClosest?location.latitude=${lat}&location.longitude=${lng}&requiredQuality=LOW&key=${env.GOOGLE_SERVER_KEY}`;
    const res = await fetch(u);
    if (res.status === 404) return { covered: false };
    if (!res.ok) throw new Error("solar");
    const d = await res.json();
    const sp = d.solarPotential || {};
    return {
      covered: true,
      quality: d.imageryQuality,
      center: d.center,
      maxPanels: sp.maxArrayPanelsCount,
      panelWatts: sp.panelCapacityWatts,
      panelHeightM: sp.panelHeightMeters, panelWidthM: sp.panelWidthMeters,
      segments: (sp.roofSegmentStats || []).map(s => ({
        pitch: s.pitchDegrees, azimuth: s.azimuthDegrees,
        areaM2: s.stats && s.stats.areaMeters2,
        centre: s.center, box: s.boundingBox,
      })),
    };
  });
  if (r.data && r.data.capped) return json({ error: "daily_cap" }, 503);
  return json(r.data);
}
