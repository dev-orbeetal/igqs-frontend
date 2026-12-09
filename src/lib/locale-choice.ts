const COOKIE = "igqs_lang_set";
const YEAR = 60 * 60 * 24 * 365;

export function hasLocaleChoice() {
  if (typeof document === "undefined") return true;
  return document.cookie.split(";").some((part) => part.trim().startsWith(`${COOKIE}=`));
}

export function rememberLocaleChoice() {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=1; Path=/; Max-Age=${YEAR}; SameSite=Lax${secure}`;
}
