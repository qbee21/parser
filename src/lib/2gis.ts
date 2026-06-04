import { mockBusinesses } from "@/data/mock-businesses";
import { CATEGORY_QUERY_MAP } from "@/lib/constants";
import { resolveCityCoordinates } from "@/lib/search";
import { BusinessRecord, SearchFormValues } from "@/types/business";

type RegionResponse = {
  result?: {
    items?: Array<{
      uri_code?: string;
      center?: {
        lat?: number;
        lon?: number;
      };
    }>;
  };
};

type PlacesResponse = {
  meta?: {
    code?: number;
    error?: {
      message?: string;
      type?: string;
    };
  };
  result?: {
    items?: Array<{
      id?: string;
      name?: string;
      address_name?: string;
      full_address_name?: string;
      point?: {
        lat?: number;
        lon?: number;
      };
      reviews?: {
        general_rating?: number;
      };
      external_content?: {
        website?: string;
      };
      site_url?: string;
    }>;
    total?: number;
  };
};

type PlaceItem = NonNullable<NonNullable<PlacesResponse["result"]>["items"]>[number];
const PLACES_PAGE_SIZE = 10;
const MAX_PLACES_PAGES = 5;

function build2GisLink(item: PlaceItem, regionUriCode?: string | null) {
  if (item.id && regionUriCode) {
    return `https://2gis.ru/${regionUriCode}/firm/${item.id}`;
  }

  return `https://2gis.ru/search/${encodeURIComponent(item.name ?? "")}`;
}

function map2GisItems(
  items: PlaceItem[],
  query: SearchFormValues,
  regionUriCode?: string | null,
) {
  return items
    .filter(
      (item) =>
        item.id &&
        item.name &&
        typeof item.point?.lat === "number" &&
        typeof item.point?.lon === "number",
    )
    .map<BusinessRecord>((item) => ({
      id: item.id!,
      name: item.name!,
      category: query.category,
      city: query.city,
      address: item.full_address_name || item.address_name || "Адрес не указан",
      phone: "Недоступно без расширенного доступа 2GIS",
      rating: item.reviews?.general_rating ?? null,
      lat: item.point!.lat!,
      lon: item.point!.lon!,
      link2gis: build2GisLink(item, regionUriCode),
      website: item.site_url ?? item.external_content?.website ?? null,
      source: "2gis",
    }));
}

async function fetchCityCenter(
  apiKey: string,
  city: string,
): Promise<{ lat: number; lon: number; regionUriCode: string | null } | null> {
  const fallbackCenter = resolveCityCoordinates(city);
  const url = new URL("https://catalog.api.2gis.com/2.0/region/search");
  url.searchParams.set("key", apiKey);
  url.searchParams.set("q", city);
  url.searchParams.set("lang", "ru");
  url.searchParams.set("locale", "ru_RU");
  url.searchParams.set("page_size", "1");
  url.searchParams.set("fields", "items.uri_code");

  try {
    const response = await fetch(url.toString(), {
      next: { revalidate: 86400 },
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return fallbackCenter ? { ...fallbackCenter, regionUriCode: null } : null;
    }

    const payload = (await response.json()) as RegionResponse;
    const region = payload.result?.items?.[0];
    const center = region?.center;

    if (typeof center?.lat !== "number" || typeof center?.lon !== "number") {
      return fallbackCenter
        ? { ...fallbackCenter, regionUriCode: region?.uri_code ?? null }
        : null;
    }

    return {
      lat: center.lat,
      lon: center.lon,
      regionUriCode: region?.uri_code ?? null,
    };
  } catch {
    return fallbackCenter ? { ...fallbackCenter, regionUriCode: null } : null;
  }
}

async function fetchPlacesPage(
  apiKey: string,
  query: SearchFormValues,
  searchCenter: { lat: number; lon: number },
  page: number,
) {
  const url = new URL("https://catalog.api.2gis.com/3.0/items");
  url.searchParams.set("key", apiKey);
  url.searchParams.set("q", CATEGORY_QUERY_MAP[query.category]);
  url.searchParams.set("type", "branch");
  url.searchParams.set("radius", String(query.radiusKm * 1000));
  url.searchParams.set("page_size", String(PLACES_PAGE_SIZE));
  url.searchParams.set("page", String(page));
  url.searchParams.set("location", `${searchCenter.lon},${searchCenter.lat}`);
  url.searchParams.set("locale", "ru_RU");
  url.searchParams.set(
    "fields",
    "items.point,items.reviews,items.site_url,items.external_content",
  );

  if (query.websiteMode === "without-site") {
    url.searchParams.set("has_site", "false");
  }

  const response = await fetch(url.toString(), {
    next: { revalidate: 1800 },
    headers: {
      Accept: "application/json",
    },
  });

  const payload = (await response.json()) as PlacesResponse;

  if (!response.ok || (payload.meta?.code && payload.meta.code !== 200)) {
    const reason =
      payload.meta?.error?.message?.trim() ||
      `2GIS request failed with ${response.status || payload.meta?.code}`;
    throw new Error(reason);
  }

  return payload;
}

export async function fetchBusinessesFrom2Gis(query: SearchFormValues): Promise<{
  items: BusinessRecord[];
  usingFallback: boolean;
  fallbackReason: string | null;
  searchCenter: { lat: number; lon: number } | null;
}> {
  const apiKey = process.env.DGIS_API_KEY ?? process.env.NEXT_PUBLIC_2GIS_API_KEY;

  if (!apiKey) {
    return {
      items: mockBusinesses,
      usingFallback: true,
      fallbackReason: "Не задан DGIS_API_KEY.",
      searchCenter: resolveCityCoordinates(query.city),
    };
  }

  const searchCenter = await fetchCityCenter(apiKey, query.city);

  if (!searchCenter) {
    return {
      items: mockBusinesses,
      usingFallback: true,
      fallbackReason: `Не удалось определить координаты для города "${query.city}".`,
      searchCenter: resolveCityCoordinates(query.city),
    };
  }

  try {
    const collected: PlaceItem[] = [];

    for (let page = 1; page <= MAX_PLACES_PAGES; page += 1) {
      const payload = await fetchPlacesPage(apiKey, query, searchCenter, page);
      const pageItems = payload.result?.items ?? [];

      collected.push(...pageItems);

      if (pageItems.length < PLACES_PAGE_SIZE) {
        break;
      }
    }

    const mapped = map2GisItems(collected, query, searchCenter.regionUriCode);

    return {
      items: mapped.length > 0 ? mapped : mockBusinesses,
      usingFallback: mapped.length === 0,
      fallbackReason:
        mapped.length === 0
          ? "2GIS не вернул подходящие компании по этому запросу."
          : null,
      searchCenter,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Неизвестная ошибка запроса к 2GIS.";

    return {
      items: mockBusinesses,
      usingFallback: true,
      fallbackReason: `Ошибка 2GIS API: ${message}`,
      searchCenter,
    };
  }
}
