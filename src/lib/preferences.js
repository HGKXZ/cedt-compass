const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

// The first value is the default.
const PREFERENCES = {
  lang: ["th", "en"],
  theme: ["light", "dark"],
};

// Accepts the cookie store returned by cookies() from next/headers.
export function readPreference(cookieStore, name) {
  const allowed = PREFERENCES[name];
  const value = cookieStore.get(name)?.value;
  return allowed.includes(value) ? value : allowed[0];
}

// Browser only.
export function savePreference(name, value) {
  document.cookie = `${name}=${value}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
}
