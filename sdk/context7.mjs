/**
 * sdk/context7.mjs — Real Upstash Context7 Live Documentation Client
 * Fetches up-to-date library docs (GSAP, Lenis, Tailwind v4, Three.js, React 19, Remotion)
 * so coding agents never hallucinate outdated APIs.
 */

const CONTEXT7_BASE = "https://context7.com/api/v1";

async function fetchJsonOrText(url, headers = {}) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "design-motion-atlas-v8-codemode",
      ...headers,
    },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`Context7 HTTP ${res.status} for ${url}: ${await res.text().catch(() => "")}`);
  }
  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : res.text();
}

export async function searchLibrary({ query }) {
  if (!query || !String(query).trim()) {
    throw new Error("context7.searchLibrary requires a non-empty `query` (e.g. 'gsap', 'tailwindcss', 'lenis').");
  }
  const url = `${CONTEXT7_BASE}/search?query=${encodeURIComponent(String(query).trim())}`;
  const data = await fetchJsonOrText(url);
  return { source: "context7", query, results: data };
}

export async function fetchLibraryDocs({ libraryId, topic = "", tokens = 5000 }) {
  if (!libraryId || !String(libraryId).trim()) {
    throw new Error("context7.fetchLibraryDocs requires `libraryId` (e.g. '/greensock/gsap' or '/tailwindlabs/tailwindcss').");
  }
  const cleanId = String(libraryId).replace(/^\/+/, "");
  const params = new URLSearchParams({ type: "txt", tokens: String(tokens) });
  if (topic) params.set("topic", String(topic));
  const url = `${CONTEXT7_BASE}/${cleanId}?${params.toString()}`;
  const docs = await fetchJsonOrText(url);
  return { source: "context7", libraryId: `/${cleanId}`, topic, docs };
}
