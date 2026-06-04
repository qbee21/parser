import { ArrowRight, Building2, Sparkles } from "lucide-react";

import { FeatureGrid } from "@/components/sections/feature-grid";
import { SavedSearches } from "@/components/search/saved-searches";
import { SearchForm } from "@/components/search/search-form";
import { APP_ALIAS, APP_NAME } from "@/lib/constants";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[40px] border border-white/60 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_rgba(231,246,242,0.85)_45%,_rgba(213,234,229,0.92)_100%)] p-6 shadow-[0_28px_90px_rgba(19,57,52,0.12)] md:p-10">
          <div className="absolute -right-20 top-0 h-56 w-56 rounded-full bg-[#9fd5ca]/50 blur-3xl" />
          <div className="absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-[#f4d9b7]/45 blur-3xl" />

          <div className="relative grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#cfe3de] bg-white/80 px-4 py-2 text-sm text-[#143632]">
                <Sparkles className="h-4 w-4 text-[#0f766e]" />
                Находите компании из 2GIS, у которых еще нет сайта
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#143632] text-white">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-heading text-sm uppercase tracking-[0.3em] text-[#5d8078]">
                      {APP_ALIAS}
                    </p>
                    <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-[#143632] md:text-6xl">
                      {APP_NAME}
                    </h1>
                  </div>
                </div>

                <p className="max-w-2xl text-lg leading-8 text-[#365b54]">
                  Локальный радар для агентств, фрилансеров и отделов продаж: ищите
                  бизнесы по городу, нише и радиусу, фильтруйте тех, у кого нет сайта,
                  и сразу выгружайте лиды в удобный формат.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-[#365b54]">
                <div className="rounded-full border border-[#cfe3de] bg-white/80 px-4 py-2">
                  Поиск по категориям
                </div>
                <div className="rounded-full border border-[#cfe3de] bg-white/80 px-4 py-2">
                  Горячие категории
                </div>
                <div className="rounded-full border border-[#cfe3de] bg-white/80 px-4 py-2">
                  Экспорт в Excel / CSV
                </div>
              </div>

              <a
                href="#search"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0f766e]"
              >
                Перейти к поиску
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div id="search">
              <SearchForm />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 pb-16 sm:px-6 lg:px-8">
        <FeatureGrid />

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(19,57,52,0.08)]">
            <h2 className="text-2xl font-semibold text-[#143632]">Что уже готово в этой версии</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-[#f7fbfa] p-5">
                <p className="text-lg font-medium text-[#143632]">Главный экран</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Быстрый вход в поиск: город, категория, радиус и фильтр по наличию сайта.
                </p>
              </div>
              <div className="rounded-3xl bg-[#f7fbfa] p-5">
                <p className="text-lg font-medium text-[#143632]">Результаты</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Карточки компаний, статусы, рейтинг, ссылка в 2GIS и экспорт таблицы.
                </p>
              </div>
              <div className="rounded-3xl bg-[#f7fbfa] p-5">
                <p className="text-lg font-medium text-[#143632]">Локальное сохранение</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Последние поиски сохраняются в браузере и доступны повторно одним кликом.
                </p>
              </div>
              <div className="rounded-3xl bg-[#f7fbfa] p-5">
                <p className="text-lg font-medium text-[#143632]">Готовность к API</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Достаточно добавить `DGIS_API_KEY`, и приложение начнет ходить в
                  официальный 2GIS Places API.
                </p>
              </div>
            </div>
          </div>

          <SavedSearches />
        </div>
      </section>
    </main>
  );
}
