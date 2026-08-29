// Dump travel_blogs rows from Supabase to see exactly what the DB serves
import fs from "fs";
const ENV = fs.readFileSync("c:/Users/hp/Desktop/Travelmate/route-radiancy/.env", "utf8");
const url = ENV.match(/VITE_SUPABASE_URL="([^"]+)"/)?.[1];
const key = ENV.match(/VITE_SUPABASE_PUBLISHABLE_KEY="([^"]+)"/)?.[1];
const res = await fetch(`${url}/rest/v1/travel_blogs?select=slug,title,author_name,read_time,cover_image,category&order=published_at.desc`, {
  headers: { apikey: key, Authorization: `Bearer ${key}` },
});
const rows = await res.json();
const out = [];
out.push("HTTP " + res.status + " — " + (Array.isArray(rows) ? rows.length + " rows" : JSON.stringify(rows)));
for (const r of rows || []) {
  out.push(`${r.slug} | author=${r.author_name} | read=${r.read_time} | cat=${r.category} | img=${(r.cover_image || "").slice(0, 70)}`);
}
fs.writeFileSync("c:/Users/hp/Desktop/Travelmate/route-radiancy/db-rows.txt", out.join("\n"), "utf8");
