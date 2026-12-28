import site from "./siteSettings.json";
export { site };
export function asset(path: string) {
  return /^(?:https?:|data:|blob:)/i.test(path) || path.startsWith(import.meta.env.BASE_URL) ? path : import.meta.env.BASE_URL + path.replace(/^\.?\//, "");
}
export const nameParts = site.name.trim().split(/\s+/);
export const monogram = (nameParts[0]?.[0] || "P").toUpperCase() + ".";
// The shipped demo endpoints are usable only at the original site URL. Forks
// must opt into their own service through a locally supplied Vite variable.
const atDemo = typeof window !== "undefined" &&
  (window.location.origin + window.location.pathname).replace(/\/$/, "") === site.demoIntegrations.siteUrl.replace(/\/$/, "") &&
  Boolean(site.demoIntegrations.siteUrl) && site.url.replace(/\/$/, "") === site.demoIntegrations.siteUrl.replace(/\/$/, "");
export const ragApiUrl = import.meta.env.VITE_BACKEND_API_URL || (atDemo ? site.demoIntegrations.ragApiUrl : "");
export const mailApiUrl = import.meta.env.VITE_MAIL_API_URL || (atDemo ? site.demoIntegrations.mailApiUrl : "");
