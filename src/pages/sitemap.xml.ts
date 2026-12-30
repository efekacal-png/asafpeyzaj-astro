import type { APIRoute } from "astro";
import fs from "node:fs";
import path from "node:path";
import { servicesData } from "../data/services";
import { projectsData } from "../data/projects";
import { blogPosts } from "../data/blog-posts";

const BASE_URL = "https://asafpeyzaj.com";

export const GET: APIRoute = () => {
  const today = new Date().toISOString().split("T")[0];

  const plantsPath = path.resolve(process.cwd(), "public/data/plants-index.json");
  const plants: { slug: string }[] = JSON.parse(fs.readFileSync(plantsPath, "utf8"));

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
    { loc: `${BASE_URL}/`, lastmod: today, changefreq: "weekly", priority: "1.0" },
    { loc: `${BASE_URL}/services`, lastmod: today, changefreq: "weekly", priority: "0.9" },
    { loc: `${BASE_URL}/projeler`, lastmod: today, changefreq: "weekly", priority: "0.9" },
    { loc: `${BASE_URL}/bitki-katalogu`, lastmod: today, changefreq: "weekly", priority: "0.9" },
    { loc: `${BASE_URL}/bitki-katalogu/ozellikler`, lastmod: today, changefreq: "monthly", priority: "0.6" },
    { loc: `${BASE_URL}/blog`, lastmod: today, changefreq: "weekly", priority: "0.8" },
    { loc: `${BASE_URL}/about-us`, lastmod: today, changefreq: "monthly", priority: "0.7" },
    { loc: `${BASE_URL}/contact-us`, lastmod: today, changefreq: "monthly", priority: "0.8" },
  ];

  for (const s of servicesData) {
    urls.push({
      loc: `${BASE_URL}/services/${s.slug}`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.9",
    });
  }

  for (const p of projectsData) {
    urls.push({
      loc: `${BASE_URL}/projeler/${p.slug}`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.8",
    });
  }

  for (const post of blogPosts) {
    urls.push({
      loc: `${BASE_URL}/blog/${post.slug}`,
      lastmod: post.dateIso || today,
      changefreq: "monthly",
      priority: "0.8",
    });
  }

  for (const plant of plants) {
    urls.push({
      loc: `${BASE_URL}/bitki-katalogu/${plant.slug}`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
