// Fixed public origin: canonical links, og:url and JSON-LD must not depend on the request host
// (preview deployments and the bare domain would otherwise produce their own canonicals).
export const SITE_ORIGIN = "https://www.77sense.com";

// Meta (Facebook/Instagram) pixel ID from Events Manager. Empty string = pixel off.
export const META_PIXEL_ID = "2630806140678542";
