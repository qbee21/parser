"use client";

import { useEffect, useRef, useState } from "react";
import * as XLSX from "xlsx";

import { BusinessCard } from "@/components/results/business-card";
import { Button } from "@/components/ui/button";
import { SearchResponse } from "@/types/business";

type ResultsClientProps = {
  data: SearchResponse;
};

const PAGE_SIZE = 6;
const STORAGE_KEY = "siteless.saved-searches";

function downloadFile(content: BlobPart, fileName: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function ResultsClient({ data }: ResultsClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const totalPages = Math.max(1, Math.ceil(data.items.length / PAGE_SIZE));
  const visibleItems = data.items.slice(0, currentPage * PAGE_SIZE);

  useEffect(() => {
    const payload = {
      ...data.query,
      id: `${data.query.city}-${data.query.category}-${data.query.radiusKm}-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as Array<
      typeof payload
    >;

    const unique = [payload, ...existing].filter(
      (item, index, array) =>
        array.findIndex(
          (candidate) =>
            candidate.city === item.city &&
            candidate.category === item.category &&
            candidate.radiusKm === item.radiusKm &&
            candidate.websiteMode === item.websiteMode,
        ) === index,
    );

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(unique.slice(0, 8)));
  }, [data.query]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || currentPage >= totalPages) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCurrentPage((page) => Math.min(page + 1, totalPages));
        }
      },
      { rootMargin: "120px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [currentPage, totalPages]);

  const exportRows = data.items.map((item) => ({
    Название: item.name,
    Категория: item.category,
    Адрес: item.address,
    Телефон: item.phone,
    Рейтинг: item.rating ?? "",
    Статус: item.status === "no-site" ? "Сайта нет" : "Есть сайт",
    "2GIS": item.link2gis,
    Сайт: item.website ?? "",
  }));

  function exportCsv() {
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const csv = XLSX.utils.sheet_to_csv(worksheet);
    downloadFile(csv, "siteless-results.csv", "text/csv;charset=utf-8;");
  }

  function exportXlsx() {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Компании");
    const buffer = XLSX.write(workbook, { type: "array", bookType: "xlsx" });
    downloadFile(
      buffer,
      "siteless-results.xlsx",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 rounded-[28px] border border-[#dce9e5] bg-white/85 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-[#143632]">Результаты поиска</h2>
          <p className="text-sm text-muted-foreground">
            Пагинация и бесконечная прокрутка работают вместе: список догружается
            автоматически, а ниже можно вручную переключаться между страницами выдачи.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="rounded-full" onClick={exportCsv}>
            Экспорт CSV
          </Button>
          <Button
            className="rounded-full bg-[#143632] text-white hover:bg-[#143632]"
            onClick={exportXlsx}
          >
            Экспорт Excel
          </Button>
        </div>
      </div>

      {data.items.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-[#cbded8] bg-white/70 p-10 text-center">
          <h3 className="text-xl font-semibold text-[#143632]">Совпадений пока нет</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Попробуйте увеличить радиус поиска, сменить категорию или отключить фильтр
            &quot;только без сайта&quot;.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-4">
            {visibleItems.map((item) => (
              <BusinessCard key={item.id} item={item} />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-[#dce9e5] bg-white/75 p-4">
            <p className="text-sm text-muted-foreground">
              Страница {Math.min(currentPage, totalPages)} из {totalPages}
            </p>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <Button
                  key={page}
                  variant={page === currentPage ? "default" : "outline"}
                  className={
                    page === currentPage
                      ? "rounded-full bg-[#143632] text-white hover:bg-[#143632]"
                      : "rounded-full"
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
            </div>
          </div>

          <div ref={sentinelRef} />

          {currentPage < totalPages && (
            <div className="flex justify-center">
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
              >
                Показать еще
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
