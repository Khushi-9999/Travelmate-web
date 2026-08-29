// Temporary test harness for blog detail pages — verifies EVERY blog renders
// its own complete guide with correct per-blog data (image, author, read time).
const BASE = process.argv[2] || "http://localhost:8082";
const slugs = [
  "varanasi-ghats-first-timer",
  "rajasthan-golden-triangle-week",
  "taj-mahal-sunrise-guide",
  "kerala-backwaters-houseboat",
  "goa-beaches-heritage-guide",
  "amritsar-golden-temple-langar",
  "himachal-manali-shimla-road-trip",
  "india-budget-travel-tips",
  "udaipur-lake-palace-guide",
  "rishikesh-rafting-yoga",
];

async function fetchPage(url) {
  const res = await fetch(url, { redirect: "manual" });
  const body = await res.text();
  return { status: res.status, body };
}

const results = [];
for (const slug of slugs) {
  const url = `${BASE}/blogs/${slug}`;
  try {
    const { status, body: rawBody } = await fetchPage(url);
    const body = rawBody.replace(/<!--[\s\S]*?-->/g, ""); // strip React SSR text-node separators
    const h1 = (body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || "").trim();
    const h2s = [...body.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim(),
    );
    const authorMatch = body.match(/<span[^>]*>\s*<img[^>]*class="[^"]*rounded-full[^"]*"[^>]*>\s*([^<]+?)\s*<\/span>/);
    const readTime = body.match(/(\d+)\s*min read/);
    const heroImg = body.match(/<img[^>]*class="[^"]*h-full w-full object-cover[^"]*"[^>]*src="([^"]+)"/)
      || body.match(/<img[^>]*src="([^"]+)"[^>]*class="[^"]*h-full w-full object-cover[^"]*"/);
    const hasStructuredGuide = h2s.some((h) => /Overview/i.test(h));
    const backLink = body.includes("Back to all blogs");
    const pass =
      status === 200 &&
      hasStructuredGuide &&
      backLink &&
      h2s.length >= 5 &&
      heroImg &&
      authorMatch &&
      readTime;
    results.push({
      slug,
      status,
      h1,
      author: authorMatch ? authorMatch[1] : null,
      readTime: readTime ? Number(readTime[1]) : null,
      heroImage: heroImg ? heroImg[1].slice(0, 90) : null,
      structuredGuide: hasStructuredGuide,
      sectionCount: h2s.length,
      backLink,
      PASS: pass ? "YES" : "NO",
    });
  } catch (e) {
    results.push({ slug, error: String(e), PASS: "NO" });
  }
}
console.log(JSON.stringify(results, null, 1));
console.log("SUMMARY:", results.every((r) => r.PASS === "YES") ? "ALL 10 BLOGS PASS" : "FAILURES PRESENT");
import fs from "fs";
fs.writeFileSync("c:/Users/hp/Desktop/Travelmate/route-radiancy/test-results.json", JSON.stringify(results, null, 1), "utf8");
