import { type NextRequest, NextResponse } from "next/server";

type SupportedLang = "it" | "en";

type LanguageEntry = {
  tag: string;
  quality: number;
  index: number;
};

function parseAcceptLanguage(header: string | null): LanguageEntry[] {
  if (!header) return [];

  return header
    .split(",")
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag?.trim().toLowerCase() ?? "";
      const qualityParam = params.find((param) =>
        param.trim().toLowerCase().startsWith("q="),
      );
      const parsedQuality = qualityParam
        ? Number.parseFloat(qualityParam.split("=")[1] ?? "0")
        : 1;
      return {
        tag,
        quality: Number.isFinite(parsedQuality) ? parsedQuality : 0,
        index,
      };
    })
    .filter((entry) => entry.tag.length > 0 && entry.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
}

export function resolvePreferredLanguage(
  acceptLanguage: string | null,
  countryCode: string | null,
): SupportedLang {
  const entries = parseAcceptLanguage(acceptLanguage);

  for (const entry of entries) {
    if (entry.tag === "*") continue;
    if (entry.tag === "it" || entry.tag.startsWith("it-")) return "it";
    if (entry.tag === "en" || entry.tag.startsWith("en-")) return "en";
  }

  const hasItalianRegion = entries.some((entry) => entry.tag.endsWith("-it"));
  if (hasItalianRegion) return "it";

  if (countryCode?.toUpperCase() === "IT") return "it";

  return "en";
}

export function proxy(request: NextRequest) {
  const country =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry");
  const language = resolvePreferredLanguage(
    request.headers.get("accept-language"),
    country,
  );

  const url = request.nextUrl.clone();
  url.pathname = `/${language}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: "/",
};
