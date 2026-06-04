import { Card, CardContent } from "@/components/ui/card";
import { HotCategory, SearchStats } from "@/types/business";

type StatsStripProps = {
  stats: SearchStats;
  hotCategories: HotCategory[];
};

export function StatsStrip({ stats, hotCategories }: StatsStripProps) {
  return (
    <section className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-[#dce9e5] bg-white/85">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Найдено компаний</p>
            <p className="mt-2 text-3xl font-semibold text-[#143632]">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-[#dce9e5] bg-white/85">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Без сайта</p>
            <p className="mt-2 text-3xl font-semibold text-[#143632]">{stats.withoutWebsite}</p>
          </CardContent>
        </Card>
        <Card className="border-[#dce9e5] bg-white/85">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Средний рейтинг</p>
            <p className="mt-2 text-3xl font-semibold text-[#143632]">
              {stats.averageRating.toFixed(1)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-[#dce9e5] bg-white/85">
        <CardContent className="p-5">
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">Горячие категории</p>
            <h2 className="text-xl font-semibold text-[#143632]">
              Где больше всего компаний без сайта
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {hotCategories.length === 0 ? (
              <div className="rounded-2xl bg-[#f7fbfa] p-4 text-sm text-muted-foreground sm:col-span-2">
                Для этого города пока недостаточно данных, чтобы выделить горячие категории.
              </div>
            ) : (
              hotCategories.map((item) => (
                <div key={item.category} className="rounded-2xl bg-[#f7fbfa] p-4">
                  <p className="font-medium text-[#143632]">{item.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.withoutWebsite} без сайта • покрытие {item.coverage}%
                  </p>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
