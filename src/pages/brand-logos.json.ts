import type { APIRoute } from "astro";
import type { SVG } from "../types";

// Outputs: /brand-logos.json
export const GET = (async () => {
  const abortController = new AbortController();

  const url = new URL("/logos.json", import.meta.env.SITE);

  const res = await fetch(url, {
    cache: "force-cache",
    signal: abortController.signal,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "max-age=864000, stale-while-revalidate=864000",
    },
  });

  const data = (await res.json()) as SVG[];

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "max-age=864000, stale-while-revalidate=864000",
    },
  });
}) satisfies APIRoute;
