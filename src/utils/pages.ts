import { getCollection } from "astro:content";

/** Alle Inhaltsseiten, neueste zuerst, bei gleichem Datum nach Titel. */
export async function getPages() {
  const pages = await getCollection("pages");
  return pages.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() ||
      a.data.title.localeCompare(b.data.title, "de"),
  );
}
