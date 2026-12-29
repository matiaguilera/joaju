import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://joaju.info",
  vite: {
    plugins: [tailwindcss()]
  },
  server: {
    host: true
  }
});
