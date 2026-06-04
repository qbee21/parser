export type SearchCategory =
  | "cafes"
  | "stores"
  | "beauty"
  | "autoservice"
  | "dentistry"
  | "fitness";

export type SearchFormValues = {
  city: string;
  category: SearchCategory;
  radiusKm: number;
  websiteMode: "without-site" | "all";
};

export type CompanyStatus = "no-site" | "has-site";

export type BusinessRecord = {
  id: string;
  name: string;
  category: SearchCategory;
  city: string;
  address: string;
  phone: string;
  rating: number | null;
  lat: number;
  lon: number;
  link2gis: string;
  website?: string | null;
  source: "mock" | "2gis";
};

export type SearchResult = BusinessRecord & {
  distanceKm: number;
  status: CompanyStatus;
};

export type SearchStats = {
  total: number;
  withoutWebsite: number;
  withWebsite: number;
  averageRating: number;
};

export type HotCategory = {
  category: SearchCategory;
  label: string;
  withoutWebsite: number;
  coverage: number;
};

export type SearchResponse = {
  query: SearchFormValues;
  items: SearchResult[];
  stats: SearchStats;
  hotCategories: HotCategory[];
  usingFallback: boolean;
  fallbackReason: string | null;
  searchCenter: { lat: number; lon: number } | null;
};
