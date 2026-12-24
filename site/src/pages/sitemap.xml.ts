// SPDX-License-Identifier: MIT
import type { APIRoute } from "astro";
import { bp1List, bpFlat, flat, macros } from "../data/load.ts";
import {
  CAPABILITIES_URL,
  PROCESSES_URL,
  VALUE_STREAMS_URL,
  bp1Url,
  capabilityUrl,
  macroUrl,
  processUrl,
} from "../data/urls.ts";

export const prerender = true;

const XML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => XML_ENTITIES[ch]);
}

// Same sources as the getStaticPaths of each page. /search/ and /l1/* are
// noindex, so they are deliberately absent.
const paths = [
  "/",
  CAPABILITIES_URL,
  PROCESSES_URL,
  VALUE_STREAMS_URL,
  ...macros.map((m) => macroUrl(m.id)),
  ...bp1List().map(({ slug }) => bp1Url(slug)),
  ...flat.filter((c) => !c.deprecated).map((c) => capabilityUrl(c.id)),
  ...bpFlat.filter((b) => !b.deprecated).map((b) => processUrl(b.id)),
];

export const GET: APIRoute = ({ site }) => {
  const urls = paths
    .map((path) => `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=86400",
    },
  });
};
