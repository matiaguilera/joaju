import type { APIRoute } from "astro";
import { activities, activityYears } from "../data/activities";

export const GET: APIRoute = ({ site }) => {
  const paths = [
    "/",
    "/donaciones/",
    "/actividades/",
    ...activityYears.map((year) => `/actividades/${year}/`),
    ...activities.map(({ year, slug }) => `/actividades/${year}/${slug}/`)
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } }
  );
};
