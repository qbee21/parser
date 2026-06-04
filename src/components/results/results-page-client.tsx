"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Database } from "lucide-react";

import { ResultsClient } from "@/components/results/results-client";
import { StatsStrip } from "@/components/results/stats-strip";
import { SearchForm } from "@/components/search/search-form";
import { Badge } from "@/components/ui/badge";
import { mockBusinesses } from "@/data/mock-businesses";
import { CATEGORY_OPTIONS, DEFAULT_QUERY } from "@/lib/constants";
import { buildSearchResponse, resolveCityCoordinates } from "@/lib/search";
import { SearchFormValues } from "@/types/business";

const VALID_CATEGORIES = new Set(CATEGORY_OPTIONS.map((option) => option.value));

function getCategory(value: string | null): SearchFormValues["category"] {
  return value && VALID_CATEGORIES.has(value as SearchFormValues["category"])
    ? (value as SearchFormValues["category"])
    : DEFAULT_QUERY.category;
}

function getWebsiteMode(value: string | null): SearchFormValues["websiteMode"] {
  return value === "all" ? "all" : "without-site";
}

function getRadius(value: string | null) {
  const parsed = Number(value ?? DEFAULT_QUERY.radiusKm);

  if (!Number.isFinite(parsed)) {
    return DEFAULT_QUERY.radiusKm;
  }

  return Math.min(30, Math.max(1, parsed));
}

export function ResultsPageClient() {
  const searchParams = useSearchParams();

  const query: SearchFormValues = {
    city: searchParams.get("city")?.trim() || DEFAULT_QUERY.city,
    category: getCategory(searchParams.get("category")),
    radiusKm: getRadius(searchParams.get("radiusKm")),
    websiteMode: getWebsiteMode(searchParams.get("websiteMode")),
  };

  const data = buildSearchResponse(
    mockBusinesses,
    query,
    true,
    "GitHub Pages runs this project as a static demo with local sample data.",
    resolveCityCoordinates(query.city),
  );

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(19,57,52,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0f766e]"
            >
              <ArrowLeft className="h-4 w-4" />
              РќР° РіР»Р°РІРЅС‹Р№ СЌРєСЂР°РЅ
            </Link>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#143632]">
              РќР°Р№РґРµРЅРЅС‹Рµ РєРѕРјРїР°РЅРёРё РґР»СЏ outreach
            </h1>
            <p className="text-muted-foreground">
              {data.query.city} вЂў СЂР°РґРёСѓСЃ {data.query.radiusKm} РєРј вЂў{" "}
              {data.query.websiteMode === "without-site"
                ? "С‚РѕР»СЊРєРѕ РєРѕРјРїР°РЅРёРё Р±РµР· СЃР°Р№С‚Р°"
                : "РІСЃРµ РєРѕРјРїР°РЅРёРё"}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Badge className="rounded-full bg-[#143632] text-white hover:bg-[#143632]">
              {data.items.length} РєРѕРјРїР°РЅРёР№
            </Badge>
            <Badge variant="outline" className="rounded-full border-[#cfe3de] bg-[#f7fbfa]">
              <Database className="mr-2 h-3.5 w-3.5" />
              Static demo dataset
            </Badge>
          </div>
        </div>

        <SearchForm defaultValues={data.query} compact />
      </div>

      <StatsStrip stats={data.stats} hotCategories={data.hotCategories} />

      <div className="rounded-[28px] border border-[#efe0bd] bg-[#fff8eb] p-4 text-sm text-[#6f5a2d]">
        <p>GitHub Pages hosts a static build, so search results are shown from the bundled demo dataset.</p>
        {data.fallbackReason && <p className="mt-2 font-medium">{data.fallbackReason}</p>}
      </div>

      <ResultsClient data={data} />
    </main>
  );
}
