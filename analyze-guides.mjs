// Analyzes blogGuides.ts: which blog slugs lack a structured BLOG_GUIDES entry
import fs from "fs";
const src = fs.readFileSync("c:/Users/hp/Desktop/Travelmate/route-radiancy/src/data/blogGuides.ts", "utf8");

const blogSlugs = [...src.matchAll(/\n    slug: "([a-z0-9-]+)",/g)].map((m) => m[1]);
const guideKeys = [...src.matchAll(/\n  "([a-z0-9-]+)": \{/g)].map((m) => m[1]);

console.log("BLOG SLUGS (" + blogSlugs.length + "):", blogSlugs.join(", "));
console.log("GUIDE KEYS (" + guideKeys.length + "):", guideKeys.join(", "));
console.log("MISSING GUIDES:", blogSlugs.filter((s) => !guideKeys.includes(s)).join(", ") || "none");
console.log("UNMATCHED GUIDES:", guideKeys.filter((s) => !blogSlugs.includes(s)).join(", ") || "none");
