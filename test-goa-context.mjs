// Dump HTML context around the author name on the Goa page
import fs from "fs";
const BASE = process.argv[2] || "http://localhost:8082";
const res = await fetch(`${BASE}/blogs/goa-beaches-heritage-guide`);
const body = (await res.text()).replace(/<!--[\s\S]*?-->/g, "");
const idx = body.indexOf("Souza");
const snippet = idx >= 0 ? body.slice(Math.max(0, idx - 400), idx + 100) : "NOT FOUND";
fs.writeFileSync("c:/Users/hp/Desktop/Travelmate/route-radiancy/goa-context.txt", "index=" + idx + "\n\n" + snippet, "utf8");
