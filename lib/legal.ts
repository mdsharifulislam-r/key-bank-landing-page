import { cacheLife } from "next/cache";
import { privacyHtml, termsHtml } from "@/data/legal-content";
import { getDisclaimer } from "@/lib/api";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export type LegalType = "terms" | "privacy";
export type TocItem = { id: string; title: string };

/**
 * Admin-dashboard text shorter than this (plain-text characters) is treated as
 * not set — e.g. test entries — and the bundled policy is shown instead.
 */
const MIN_API_TEXT_LENGTH = 400;

function plainText(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * The policy to show, with a table of contents. English is the binding version
 * (Terms §Language), so the body is not machine-translated.
 */
export async function getLegalDocument(
  type: LegalType,
  locale: Locale,
): Promise<{ html: string; toc: TocItem[] }> {
  "use cache";
  cacheLife("minutes");

  const remote = await getDisclaimer(type);
  const useRemote = !!remote && plainText(remote).length >= MIN_API_TEXT_LENGTH;
  const bundled = type === "terms" ? termsHtml : privacyHtml;
  const { email } = await getSection("settings", locale);
  const source = useRemote ? remote : bundled.replaceAll(site.email, email);

  // Site-relative links ("/privacy") → this locale ("/en/privacy").
  let html = source.replace(/href="\/(?!\/|en\/|ar\/|fr\/)/g, `href="/${locale}/`);

  const toc: TocItem[] = [];
  html = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_match, attrs: string, inner: string) => {
    const index = toc.length + 1;
    const id = `section-${index}`;
    toc.push({ id, title: plainText(inner) });
    const cleanAttrs = attrs.replace(/\s+id="[^"]*"/g, "");
    const badge = useRemote ? "" : `<span class="legal-num" aria-hidden="true">${index}</span>`;
    return `<h2 id="${id}"${cleanAttrs}>${badge}<span>${inner}</span></h2>`;
  });

  return { html, toc };
}
