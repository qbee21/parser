import { ExternalLink, Phone, Star } from "lucide-react";

import { CATEGORY_LABELS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { SearchResult } from "@/types/business";

type BusinessCardProps = {
  item: SearchResult;
};

export function BusinessCard({ item }: BusinessCardProps) {
  const statusLabel = item.status === "no-site" ? "Сайта нет" : "Есть сайт";

  return (
    <Card className="border-[#dce9e5] bg-white/85 shadow-[0_18px_40px_rgba(16,55,51,0.08)]">
      <CardContent className="space-y-5 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <Badge variant="outline" className="rounded-full border-[#d3e8e2] bg-[#f5fbf9]">
              {CATEGORY_LABELS[item.category]}
            </Badge>
            <div>
              <h3 className="text-lg font-semibold text-[#143632]">{item.name}</h3>
              <p className="text-sm text-muted-foreground">{item.address}</p>
            </div>
          </div>

          <Badge
            className={
              item.status === "no-site"
                ? "rounded-full bg-[#143632] text-white hover:bg-[#143632]"
                : "rounded-full bg-[#dff2e9] text-[#175c49] hover:bg-[#dff2e9]"
            }
          >
            {statusLabel}
          </Badge>
        </div>

        <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
          <div className="rounded-2xl bg-[#f7fbfa] p-3">
            <p className="mb-1 text-xs uppercase tracking-[0.2em] text-[#5a7a74]">Телефон</p>
            <div className="flex items-center gap-2 font-medium text-[#143632]">
              <Phone className="h-4 w-4" />
              <span>{item.phone}</span>
            </div>
          </div>
          <div className="rounded-2xl bg-[#f7fbfa] p-3">
            <p className="mb-1 text-xs uppercase tracking-[0.2em] text-[#5a7a74]">Рейтинг</p>
            <div className="flex items-center gap-2 font-medium text-[#143632]">
              <Star className="h-4 w-4 fill-current text-[#f59e0b]" />
              <span>{item.rating === null ? "Н/д" : item.rating.toFixed(1)}</span>
            </div>
          </div>
          <div className="rounded-2xl bg-[#f7fbfa] p-3">
            <p className="mb-1 text-xs uppercase tracking-[0.2em] text-[#5a7a74]">Дистанция</p>
            <p className="font-medium text-[#143632]">{item.distanceKm.toFixed(1)} км</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">
            {item.website
              ? `Сайт: ${item.website}`
              : "Компания выглядит как кандидат на outreach: сайт не обнаружен."}
          </p>
          <a
            href={item.link2gis}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}
          >
            Открыть в 2GIS
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
