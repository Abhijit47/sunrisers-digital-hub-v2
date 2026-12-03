import jsonData from "@/data/logos.json";
import type { SVG } from "@/types";
import type { APIRoute } from "astro";

// Outputs: /brand-logos.json
export const GET = (async () => {
  try {
    // const abortController = new AbortController();

    // const url = `${PUBLIC_BASE_URL}/logos.json`;
    // console.log("Fetching brand logos from:", url);

    // const res = await fetch(url, {
    //   cache: "force-cache",
    //   headers: {
    //     "Content-Type": "application/json",
    //     "Cache-Control": "max-age=864000, stale-while-revalidate=864000",
    //   },
    // });

    // const data = (await res.json()) as SVG[];
    const data = jsonData as SVG[];

    return new Response(JSON.stringify(data, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "max-age=864000, stale-while-revalidate=864000",
      },
    });
  } catch (err) {
    console.error("Error fetching brand logos:", err);
    return new Response(
      JSON.stringify({ error: "Failed to fetch brand logos" }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
}) satisfies APIRoute;
