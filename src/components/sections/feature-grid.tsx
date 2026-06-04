import { BarChart3, DatabaseZap, FileSpreadsheet, MapPinned } from "lucide-react";

const items = [
  {
    title: "Поиск по 2GIS",
    description:
      "Город, категория и радиус в одном потоке. API-слой уже подготовлен под официальный ключ 2GIS.",
    icon: MapPinned,
  },
  {
    title: "Чистая квалификация",
    description:
      "Сразу видно, у кого сайта нет, а где уже есть лендинг или корпоративная витрина.",
    icon: DatabaseZap,
  },
  {
    title: "Экспорт лидов",
    description:
      "Выгружайте найденные компании в CSV или XLSX и передавайте подборки в продажи или CRM.",
    icon: FileSpreadsheet,
  },
  {
    title: "Быстрая аналитика",
    description:
      "Статистика по нише и горячие категории помогают понять, где спрос на сайт выше всего.",
    icon: BarChart3,
  },
];

export function FeatureGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.title}
            className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-[0_18px_60px_rgba(19,57,52,0.08)] backdrop-blur"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6f4f1] text-[#0f766e]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-[#143632]">{item.title}</h3>
            <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
          </article>
        );
      })}
    </section>
  );
}
