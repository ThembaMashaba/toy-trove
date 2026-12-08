import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://toytrove.co.za",
  integrations: [sitemap()],
  output: "static"
});