import { CATEGORY_LABELS, CITY_COORDINATES } from "@/lib/constants";
import {
  BusinessRecord,
  CompanyStatus,
  HotCategory,
  SearchFormValues,
  SearchResponse,
  SearchResult,
  SearchStats,
} from "@/types/business";

const EARTH_RADIUS_KM = 6371;

export function normalizeCity(city: string) {
  return city.trim().toLowerCase();
}

export function resolveCityCoordinates(city: string) {
  return CITY_COORDINATES[normalizeCity(city)] ?? null;
}

export function hasWebsite(item: Pick<BusinessRecord, "website">) {
  return Boolean(item.website && item.website.trim().length > 0);
}

export function getCompanyStatus(item: Pick<BusinessRecord, "website">): CompanyStatus {
  return hasWebsite(item) ? "has-site" : "no-site";
}

export function calculateDistanceKm(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number },
) {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const latDelta = toRadians(to.lat - from.lat);
  const lonDelta = toRadians(to.lon - from.lon);
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);

  const a =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(lonDelta / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function enrichSearchResults(
  items: BusinessRecord[],
  query: SearchFormValues,
  searchCenter: { lat: number; lon: number } | null,
): SearchResult[] {
  return items
    .map((item) => {
      const distanceKm = searchCenter
        ? calculateDistanceKm(searchCenter, { lat: item.lat, lon: item.lon })
        : 0;

      return {
        ...item,
        distanceKm,
        status: getCompanyStatus(item),
      };
    })
    .filter((item) => item.category === query.category)
    .filter((item) => normalizeCity(item.city) === normalizeCity(query.city))
    .filter((item) => item.distanceKm <= query.radiusKm || searchCenter === null)
    .filter((item) => query.websiteMode === "all" || item.status === "no-site")
    .sort((left, right) => left.distanceKm - right.distanceKm);
}

export function buildSearchStats(items: SearchResult[]): SearchStats {
  const withoutWebsite = items.filter((item) => item.status === "no-site").length;
  const withWebsite = items.length - withoutWebsite;
  const ratings = items
    .map((item) => item.rating)
    .filter((rating): rating is number => typeof rating === "number");
  const averageRating =
    ratings.length === 0 ? 0 : ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;

  return {
    total: items.length,
    withoutWebsite,
    withWebsite,
    averageRating,
  };
}

export function buildHotCategories(items: BusinessRecord[], city: string): HotCategory[] {
  const filtered = items.filter((item) => normalizeCity(item.city) === normalizeCity(city));

  return Object.entries(CATEGORY_LABELS)
    .map(([category, label]) => {
      const categoryItems = filtered.filter((item) => item.category === category);
      const withoutWebsite = categoryItems.filter((item) => !hasWebsite(item)).length;
      const coverage =
        categoryItems.length === 0 ? 0 : Math.round((withoutWebsite / categoryItems.length) * 100);

      return {
        category: category as HotCategory["category"],
        label,
        withoutWebsite,
        coverage,
      };
    })
    .filter((item) => item.withoutWebsite > 0)
    .sort((left, right) => right.withoutWebsite - left.withoutWebsite)
    .slice(0, 4);
}

export function buildSearchResponse(
  items: BusinessRecord[],
  query: SearchFormValues,
  usingFallback: boolean,
  fallbackReason: string | null,
  searchCenter: { lat: number; lon: number } | null,
): SearchResponse {
  const enriched = enrichSearchResults(items, query, searchCenter);

  return {
    query,
    items: enriched,
    stats: buildSearchStats(enriched),
    hotCategories: buildHotCategories(items, query.city),
    usingFallback,
    fallbackReason,
    searchCenter,
  };
}
