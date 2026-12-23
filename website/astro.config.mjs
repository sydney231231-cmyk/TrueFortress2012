import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import yaml from "@rollup/plugin-yaml";

export default defineConfig({
  site: "https://sydney231231-cmyk.github.io",
  base: "/TrueFortress2012",
  integrations: [sitemap()],
  vite: {
    plugins: [
      yaml()
    ]
  }
});
