import type { Metadata } from "next";
import { Suspense } from "react";

import { ResultsPageClient } from "@/components/results/results-page-client";

export const metadata: Metadata = {
  title: "Р РµР·СѓР»СЊС‚Р°С‚С‹ РїРѕРёСЃРєР°",
  description: "РџРѕРґР±РѕСЂРєР° РєРѕРјРїР°РЅРёР№ РёР· 2GIS Р±РµР· СЃР°Р№С‚Р° СЃРѕ СЃС‚Р°С‚РёСЃС‚РёРєРѕР№ Рё СЌРєСЃРїРѕСЂС‚РѕРј.",
};

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(19,57,52,0.08)]">
            Loading results...
          </div>
        </main>
      }
    >
      <ResultsPageClient />
    </Suspense>
  );
}
