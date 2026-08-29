// Verify Goa page contains its author name and per-blog data
import fs from "fs";
const BASE = process.argv[2] || "http://localhost:8082";
const res = await fetch(`${BASE}/blogs/goa-beaches-heritage-guide`);
const body = (await res.text()).replace(/<!--[\s\S]*?-->/g, "");
const out = [];
out.push("status: " + res.status);
out.push("has author Souza (any encoding): " + /D(&#x27;|&#39;|')Souza/.test(body));
out.push("has Goa hero image: " + body.includes("Goa_Beach.jpg"));
out.push("has Overview: " + body.includes("Overview"));
out.push("has Basilica of Bom Jesus (Goa-specific): " + body.includes("Basilica of Bom Jesus"));
out.push("has Fontainhas (Goa-specific): " + body.includes("Fontainhas"));
out.push("has 7 min read: " + /7\s*min read/.test(body));
fs.writeFileSync("c:/Users/hp/Desktop/Travelmate/route-radiancy/goa-result.txt", out.join("\n"), "utf8");
