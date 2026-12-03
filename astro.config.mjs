// @ts-check
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import { cacheVercel } from "@astrojs/vercel/cache";
import toolbarRoutes from "@shiftescape/astro-toolbar-routes";
import tailwindcss from "@tailwindcss/vite";
import astroTypesafeRoutes from "astro-typesafe-routes";
import { defineConfig, envField } from "astro/config";
import moonarc from "moonarc";
import { loadEnv } from "vite";

const { PUBLIC_BASE_URL } = loadEnv(
  process.env.PUBLIC_BASE_URL,
  process.cwd(),
  "",
);

// https://astro.build/config
export default defineConfig({
  env: {
    schema: {
      PUBLIC_BASE_URL: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
      SECRET_KEY: envField.string({ context: "server", access: "secret" }),
    },
  },
  site: PUBLIC_BASE_URL,
  adapter: vercel(),
  cache: {
    provider: cacheVercel(),
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    react({
      compiler: {
        compilationMode: "annotation",
      },
    }),
    moonarc(),
    astroTypesafeRoutes(),
    toolbarRoutes({ showInternalRoutes: false }),
  ],
});
