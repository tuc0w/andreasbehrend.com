import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://andreasbehrend.com",
  trailingSlash: "always",
  // Codeblöcke gestaltet global.css, sie enthalten nur einfachen Text.
  markdown: { syntaxHighlight: false },
  integrations: [mdx()],
});
