import { getCollection } from "astro:content";
import { MENU } from "../consts";

/** Alle Inhaltsseiten in der Reihenfolge des Menüs, Seiten ohne Menüpunkt am Ende. */
export async function getPages() {
  const position = (id: string) => {
    const index = MENU.findIndex(({ url }) => url === `/${id}/`);
    return index === -1 ? MENU.length : index;
  };

  const pages = await getCollection("pages");
  return pages.sort(
    (a, b) => position(a.id) - position(b.id) || a.id.localeCompare(b.id),
  );
}
