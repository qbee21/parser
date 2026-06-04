"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CATEGORY_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SearchFormValues } from "@/types/business";

type SavedSearch = SearchFormValues & {
  id: string;
  createdAt: string;
};

const STORAGE_KEY = "siteless.saved-searches";

function buildQueryString(item: SearchFormValues) {
  const params = new URLSearchParams({
    city: item.city,
    category: item.category,
    radiusKm: String(item.radiusKm),
    websiteMode: item.websiteMode,
  });

  return `/results?${params.toString()}`;
}

export function SavedSearches() {
  const [items, setItems] = useState<SavedSearch[]>([]);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    try {
      setItems(JSON.parse(raw) as SavedSearch[]);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  if (items.length === 0) {
    return (
      <Card className="border-[#d9e9e4] bg-white/80">
        <CardHeader>
          <CardTitle className="text-lg text-[#143632]">РЎРѕС…СЂР°РЅРµРЅРЅС‹Рµ РїРѕРёСЃРєРё</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          РџРѕСЃР»Рµ РїРµСЂРІРѕРіРѕ РїРѕРёСЃРєР° Р·РґРµСЃСЊ РїРѕСЏРІСЏС‚СЃСЏ РІР°С€Рё Р»РѕРєР°Р»СЊРЅС‹Рµ РїРѕРґР±РѕСЂРєРё РїРѕ РіРѕСЂРѕРґР°Рј Рё РєР°С‚РµРіРѕСЂРёСЏРј.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-[#d9e9e4] bg-white/80">
      <CardHeader>
        <CardTitle className="text-lg text-[#143632]">РЎРѕС…СЂР°РЅРµРЅРЅС‹Рµ РїРѕРёСЃРєРё</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.slice(0, 4).map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-2xl border border-[#e3efec] bg-[#f9fcfb] p-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="font-medium text-[#143632]">
                {item.city} вЂў {CATEGORY_LABELS[item.category]}
              </p>
              <p className="text-sm text-muted-foreground">
                Р Р°РґРёСѓСЃ {item.radiusKm} РєРј вЂў{" "}
                {item.websiteMode === "without-site" ? "РўРѕР»СЊРєРѕ Р±РµР· СЃР°Р№С‚Р°" : "Р’СЃРµ РєРѕРјРїР°РЅРёРё"}
              </p>
            </div>
            <Link
              href={buildQueryString(item)}
              className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}
            >
              РћС‚РєСЂС‹С‚СЊ
            </Link>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
