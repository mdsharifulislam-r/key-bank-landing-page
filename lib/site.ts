export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://keybank.app"
).replace(/\/$/, "");

export const site = {
  name: "KeyBank",
  url: siteUrl,
  /** Support + privacy contact (shown on Support, Legal and Account deletion pages). */
  email: "support@keybankmena.com",
  /** Leave empty to hide the phone number everywhere. */
  phone: "",
  phoneHref: "",
  /** Operator named in the Terms and Privacy Policy. Replace with the registered company name. */
  legalName: "KeyBank",
  /** PLACEHOLDER store listings. */
  appStoreUrl: "https://apps.apple.com/app/keybank",
  playStoreUrl: "https://play.google.com/store/apps/details?id=app.keybank",
  /** PLACEHOLDER host login. */
  loginUrl: "https://app.keybank.app/login",
} as const;
