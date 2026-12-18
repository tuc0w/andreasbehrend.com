import type { APIRoute } from "astro";
import { getPages } from "../utils/pages";

export const GET: APIRoute = async ({ site }) => {
  const paths = ["/", ...(await getPages()).map((page) => `/${page.id}/`)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
