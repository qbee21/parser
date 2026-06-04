"use client";

import { FormEvent, useTransition } from "react";
import { useRouter } from "next/navigation";

import { SearchSubmitButton } from "@/components/search/search-submit-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORY_OPTIONS, DEFAULT_QUERY } from "@/lib/constants";
import { SearchFormValues } from "@/types/business";

type SearchFormProps = {
  defaultValues?: Partial<SearchFormValues>;
  compact?: boolean;
};

export function SearchForm({ defaultValues, compact = false }: SearchFormProps) {
  const values = { ...DEFAULT_QUERY, ...defaultValues };
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const city = String(formData.get("city") ?? DEFAULT_QUERY.city).trim() || DEFAULT_QUERY.city;
    const radiusValue = Number(formData.get("radiusKm") ?? DEFAULT_QUERY.radiusKm);
    const websiteMode = String(formData.get("websiteMode") ?? DEFAULT_QUERY.websiteMode);
    const category = String(formData.get("category") ?? DEFAULT_QUERY.category);

    const params = new URLSearchParams({
      city,
      category,
      radiusKm: String(
        Number.isFinite(radiusValue)
          ? Math.min(30, Math.max(1, radiusValue))
          : DEFAULT_QUERY.radiusKm,
      ),
      websiteMode: websiteMode === "all" ? "all" : "without-site",
    });

    startTransition(() => {
      router.push(`/results?${params.toString()}`);
    });
  }

  return (
    <Card className="overflow-hidden border-white/70 bg-white/85 shadow-[0_24px_80px_rgba(19,57,52,0.12)] backdrop-blur">
      <CardContent className={compact ? "p-5 md:p-6" : "p-6 md:p-8"}>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Badge className="rounded-full bg-[#0f766e] px-3 py-1 text-white hover:bg-[#0f766e]">
              Поиск по 2GIS Places API
            </Badge>
            <Badge variant="outline" className="rounded-full border-[#c9ddd8] bg-[#f7fbfa]">
              Server Actions
            </Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr_0.8fr]">
            <div className="space-y-2">
              <Label htmlFor="city">Город</Label>
              <Input
                id="city"
                name="city"
                defaultValue={values.city}
                placeholder="Москва, Казань, Санкт-Петербург..."
                className="h-12 rounded-2xl border-[#d7e7e2] bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category-trigger">Категория</Label>
              <Select name="category" defaultValue={values.category}>
                <SelectTrigger
                  id="category-trigger"
                  className="h-12 w-full rounded-2xl border-[#d7e7e2] bg-white"
                >
                  <SelectValue placeholder="Выберите категорию" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="radiusKm">Радиус, км</Label>
              <Input
                id="radiusKm"
                name="radiusKm"
                type="number"
                min={1}
                max={30}
                defaultValue={values.radiusKm}
                className="h-12 rounded-2xl border-[#d7e7e2] bg-white"
              />
            </div>
          </div>

          <div className="grid gap-4 rounded-[28px] border border-[#d8ebe7] bg-[#f6fbf9] p-4 md:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-1">
              <p className="font-medium text-[#143632]">Фильтр по наличию сайта</p>
              <p className="text-sm text-muted-foreground">
                По умолчанию показываем только компании без сайта, но можно переключиться
                на весь список и сравнить покрытие внутри категории.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="website-mode-trigger">Режим выдачи</Label>
              <Select name="websiteMode" defaultValue={values.websiteMode}>
                <SelectTrigger
                  id="website-mode-trigger"
                  className="h-12 w-full rounded-2xl border-[#d7e7e2] bg-white"
                >
                  <SelectValue placeholder="Выберите режим" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="without-site">Только без сайта</SelectItem>
                  <SelectItem value="all">Все компании</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-sm text-muted-foreground">
              Приложение умеет искать компании через 2GIS, считать статистику, сохранять
              подборки локально и экспортировать выдачу в CSV/XLSX.
            </p>
            <SearchSubmitButton pending={isPending} />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
