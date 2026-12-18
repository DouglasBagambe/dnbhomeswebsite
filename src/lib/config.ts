const trimSlash = (value: string) => value.replace(/\/+$/, "");

// Retired API hosts; send them to the live backend until the env is updated.
const RETIRED_API_HOSTS = new Set(["homes-api.nilebitlabs.com", "dnbhomesbackend-dc6g.onrender.com", "dnbhomesbackend-r8jx.onrender.com"]);
const LIVE_API = "https://homesapi.nilebitlabs.com/api/v1";
export const resolveApiBase = (raw: string) => {
  const value = trimSlash(raw);
  try { if (RETIRED_API_HOSTS.has(new URL(value).hostname)) return LIVE_API; } catch {}
  return value;
};

export const config = {
  apiBaseUrl: resolveApiBase(
    process.env.NEXT_PUBLIC_API_BASE_URL ??
      (process.env.HOMES_E2E === "1"
        ? "http://127.0.0.1:9/api/v1"
        : process.env.NODE_ENV === "development"
          ? "http://localhost:3000/api/v1"
          : process.env.NODE_ENV === "test" ? "http://127.0.0.1:9/api/v1" : ""),
  ),
  siteUrl: trimSlash(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dnbhomes.com",
  ),
  mapboxToken: process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "",
  androidAppUrl:
    process.env.NEXT_PUBLIC_ANDROID_APP_URL ||
    "https://github.com/DouglasBagambe/dnbhomesfrontend/releases/latest/download/homes.apk",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "douglasbagambe4@gmail.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+256709488468",
  googleClientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "",
  appleClientId: process.env.NEXT_PUBLIC_APPLE_CLIENT_ID ?? "",
} as const;
