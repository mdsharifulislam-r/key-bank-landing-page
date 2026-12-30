import { sectionDefaults, type SectionKey } from "@/lib/content";
import { locales } from "@/lib/i18n";

/**
 * The built-in copy of every editable section, per language. The admin panel reads it
 * to fill its forms before anything has been saved. Public marketing text only.
 */
export async function GET() {
  const body = Object.fromEntries(
    locales.map((locale) => [
      locale,
      Object.fromEntries(
        (Object.keys(sectionDefaults) as SectionKey[]).map((key) => [key, sectionDefaults[key](locale)]),
      ),
    ]),
  );

  return Response.json(body, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300",
    },
  });
}
