import { SearchCategory, SearchFormValues } from "@/types/business";

export const APP_NAME = "БезСайта.рф";
export const APP_ALIAS = "SiteLess";
export const APP_DESCRIPTION =
  "Поиск компаний и ИП из 2GIS, у которых нет сайта: фильтры по городу, категории и радиусу, статистика по нишам и экспорт выдачи.";

export const CATEGORY_OPTIONS: Array<{
  value: SearchCategory;
  label: string;
  query: string;
  description: string;
}> = [
  {
    value: "cafes",
    label: "Кафе и рестораны",
    query: "кафе",
    description: "Кофейни, рестораны, пекарни и локальные точки питания.",
  },
  {
    value: "stores",
    label: "Магазины",
    query: "магазин",
    description: "Розница, шоурумы, лавки и небольшие торговые точки.",
  },
  {
    value: "beauty",
    label: "Салоны красоты",
    query: "салон красоты",
    description: "Парикмахерские, маникюр, косметология и барбершопы.",
  },
  {
    value: "autoservice",
    label: "Автосервисы",
    query: "автосервис",
    description: "СТО, шиномонтаж, детейлинг и ремонт авто.",
  },
  {
    value: "dentistry",
    label: "Стоматологии",
    query: "стоматология",
    description: "Частные кабинеты, клиники и семейные стоматологии.",
  },
  {
    value: "fitness",
    label: "Фитнес и спорт",
    query: "фитнес",
    description: "Фитнес-клубы, студии растяжки, йога и спортивные секции.",
  },
];

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORY_OPTIONS.map((item) => [item.value, item.label]),
) as Record<SearchCategory, string>;

export const CATEGORY_QUERY_MAP = Object.fromEntries(
  CATEGORY_OPTIONS.map((item) => [item.value, item.query]),
) as Record<SearchCategory, string>;

export const CITY_COORDINATES: Record<string, { lat: number; lon: number }> = {
  москва: { lat: 55.7558, lon: 37.6173 },
  "санкт-петербург": { lat: 59.9343, lon: 30.3351 },
  казань: { lat: 55.7961, lon: 49.1064 },
  новосибирск: { lat: 55.0084, lon: 82.9357 },
  екатеринбург: { lat: 56.8389, lon: 60.6057 },
  краснодар: { lat: 45.0355, lon: 38.9753 },
  омск: { lat: 54.9885, lon: 73.3242 },
};

export const DEFAULT_QUERY: SearchFormValues = {
  city: "Москва",
  category: "cafes",
  radiusKm: 5,
  websiteMode: "without-site",
};
