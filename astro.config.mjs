import { defineConfig, fontProviders } from "astro/config";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://anclavehq.github.io",
  base: "/landing",
  build: {
    inlineStylesheets: "always",
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Schibsted Grotesk",
      cssVariable: "--font-schibsted",
      weights: [400, 500, 600, 700],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Sofia Sans Extra Condensed",
      cssVariable: "--font-sofia",
      weights: [800, 900],
      subsets: ["latin"],
      fallbacks: ["Arial Narrow", "sans-serif"],
    },
  ],
  integrations: [svelte()],
  vite: {
    plugins: [tailwindcss()],
  },
});
