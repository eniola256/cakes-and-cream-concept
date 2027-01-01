import type { Metadata } from "next";
import { Suspense } from "react";
import CakeBrowser from "@/components/CakeBrowser";
import Header from "@/components/Header";

export const metadata: Metadata = { title: "Pick your cake: redesign concept" };

export default function CakesPage() {
  return (
    <div className="subpage">
      <Header />
      <main className="category">
        <h1>Pick your cake</h1>
        <p className="sample">Sample cakes and prices, with AI images.</p>
        {/* useSearchParams needs a Suspense boundary on a prerendered page */}
        <Suspense fallback={<p className="sample">Loading cakes…</p>}>
          <CakeBrowser />
        </Suspense>
      </main>
    </div>
  );
}
