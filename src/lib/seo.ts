const SITE = "Jay Industries and Dynamics Private Limited";

/** Standard head tags for a public page. */
export function pageHead(title: string, description: string) {
  const full = title === SITE ? SITE : `${title} | ${SITE}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
