// SPDX-License-Identifier: MIT
import type { APIRoute } from "astro";
import { bpFlat, findBpSubtree } from "../../../data/load.ts";

export const prerender = true;

export function getStaticPaths() {
  return bpFlat.map((b) => ({ params: { id: b.id } }));
}

/** Nested subtree rooted at the id, as in dist/api/business-process/<id>.json. */
export const GET: APIRoute = ({ params }) => {
  const subtree = findBpSubtree(params.id!);
  if (!subtree) {
    throw new Error(`Business process ${params.id} not found at build time`);
  }
  return new Response(JSON.stringify(subtree, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=86400",
    },
  });
};
