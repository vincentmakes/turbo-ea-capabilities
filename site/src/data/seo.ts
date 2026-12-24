// SPDX-License-Identifier: MIT
/** Structured-data and meta-description helpers for the detail pages. */

const CATALOG_NAME = "Enterprise Architecture Reference Catalog";
const MAX_DESCRIPTION_LENGTH = 300;

export interface Crumb {
  name: string;
  /** Site-relative path of the page. */
  path: string;
}

/** Serialise JSON-LD so no value can close the surrounding <script> element. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Collapse the hard-wrapped YAML text to a single line. */
export function oneLine(text: string | undefined): string {
  return (text ?? "").replace(/\s+/g, " ").trim();
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length).replace(/[\s.,;:]+$/, "")}…`;
}

/** "Name (ID): description. Context." - only the description is shortened. */
export function metaDescription(
  node: { id: string; name: string; description?: string },
  context: string
): string {
  const lead = `${node.name} (${node.id})`;
  const body = oneLine(node.description);
  if (!body) return `${lead}. ${context}`;
  const sentence = /[.!?]$/.test(body) ? body : `${body}.`;
  const room = MAX_DESCRIPTION_LENGTH - lead.length - context.length - 3;
  return `${lead}: ${truncate(sentence, room)} ${context}`;
}

export function breadcrumbJsonLd(crumbs: Crumb[], site: URL): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: new URL(crumb.path, site).href,
    })),
  };
}

export function definedTermJsonLd(
  node: { id: string; name: string; description?: string },
  path: string,
  site: URL
): object {
  const description = oneLine(node.description);
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: node.name,
    ...(description && { description }),
    termCode: node.id,
    url: new URL(path, site).href,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: CATALOG_NAME,
      url: site.href,
    },
  };
}
