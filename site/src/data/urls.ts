// SPDX-License-Identifier: MIT
/**
 * Internal page URLs. The site is built in directory format, so every page is
 * served at a trailing-slash URL and the slashless form is a redirect. Build
 * page links through these helpers so no link points at a redirect.
 *
 * Keep this module dependency-free: it is also bundled into the browser.
 */

export const CAPABILITIES_URL = "/capabilities/";
export const PROCESSES_URL = "/business-processes/";
export const VALUE_STREAMS_URL = "/value-streams/";

export function capabilityUrl(id: string): string {
  return `/capability/${id}/`;
}

export function processUrl(id: string): string {
  return `/business-process/${id}/`;
}

export function macroUrl(id: string): string {
  return `/macro/${id}/`;
}

export function bp1Url(slug: string): string {
  return `/bp1/${slug}/`;
}

export function valueStreamUrl(streamName: string): string {
  const anchor = streamName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `${VALUE_STREAMS_URL}#${anchor}`;
}

/** Normalise a request pathname to its canonical form: one trailing slash. */
export function canonicalPath(pathname: string): string {
  return `${pathname.replace(/\/+$/, "")}/`;
}
