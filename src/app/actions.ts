"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { DEFAULT_QUERY } from "@/lib/constants";
import { fetchBusinessesFrom2Gis } from "@/lib/2gis";
import { buildSearchResponse } from "@/lib/search";
import { SearchFormValues } from "@/types/business";

const searchSchema = z.object({
  city: z.string().trim().min(2).max(80),
  category: z.enum([
    "cafes",
    "stores",
    "beauty",
    "autoservice",
    "dentistry",
    "fitness",
  ]),
  radiusKm: z.coerce.number().min(1).max(30),
  websiteMode: z.enum(["without-site", "all"]),
});

export async function submitSearchAction(formData: FormData) {
  const parsed = searchSchema.safeParse({
    city: formData.get("city") ?? DEFAULT_QUERY.city,
    category: formData.get("category") ?? DEFAULT_QUERY.category,
    radiusKm: formData.get("radiusKm") ?? DEFAULT_QUERY.radiusKm,
    websiteMode: formData.get("websiteMode") ?? DEFAULT_QUERY.websiteMode,
  });

  if (!parsed.success) {
    redirect("/");
  }

  const params = new URLSearchParams({
    city: parsed.data.city,
    category: parsed.data.category,
    radiusKm: String(parsed.data.radiusKm),
    websiteMode: parsed.data.websiteMode,
  });

  redirect(`/results?${params.toString()}`);
}

export async function getSearchResults(query: SearchFormValues) {
  const parsed = searchSchema.parse(query);
  const source = await fetchBusinessesFrom2Gis(parsed);

  return buildSearchResponse(
    source.items,
    parsed,
    source.usingFallback,
    source.fallbackReason,
    source.searchCenter,
  );
}
