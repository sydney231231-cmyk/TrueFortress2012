// Prefixes a site path with the deploy base (e.g. "/TrueFortress2012"),
// so links work when the site is served from a GitHub Pages project subfolder.
const base = import.meta.env.BASE_URL.replace(/\/+$/, "");

export const url = (path: string) => `${base}${path.startsWith("/") ? path : `/${path}`}`;
