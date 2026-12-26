import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import yaml from "@rollup/plugin-yaml";

export default defineConfig({
  site: "https://truefortress2012.com",
  base: "/",
  integrations: [sitemap()],
  vite: {
    plugins: [
      yaml()
    ]
  }
});
