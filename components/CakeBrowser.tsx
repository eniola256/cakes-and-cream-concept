"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { cakes } from "@/lib/cakes";
import { filters, matchesSearch } from "@/lib/filters";
import { whatsappLink } from "@/lib/whatsapp";

export default function CakeBrowser() {
  const params = useSearchParams();
  const [showMore, setShowMore] = useState(false);

  // The address bar is the only state, so filtered views can be shared.
  const chosen = filters.flatMap((filter) => {
    const value = params.get(filter.key);
    const option = filter.options.find(([v]) => v === value);
    return option ? [{ filter, value: option[0], label: option[1] }] : [];
  });
  const query = params.get("q")?.trim() ?? "";
  const results = cakes.filter((cake) =>
    matchesSearch(cake, query) &&
    chosen.every(({ filter, value }) => filter.match(cake, value)),
  );

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    window.history.replaceState(null, "", next.size ? `?${next}` : "/cakes");
  }
  const clearAll = () => window.history.replaceState(null, "", "/cakes");

  return (
    <>
      <div className={`filters ${showMore ? "show-more" : ""}`}>
        {filters.map((filter, i) => {
          const value = params.get(filter.key) ?? "";
          const extra = i > 1 ? "extra" : "";
          return filter.key === "ready" ? (
            <label key={filter.key} className={`check ${extra}`}>
              <input type="checkbox" checked={value === "1"}
                onChange={(e) => setFilter("ready", e.target.checked ? "1" : "")} />
              {filter.label}
            </label>
          ) : (
            <label key={filter.key} className={extra}>
              {filter.label}
              <select value={value} onChange={(e) => setFilter(filter.key, e.target.value)}>
                <option value="">Any</option>
                {filter.options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
              </select>
            </label>
          );
        })}
        <button type="button" className="more" aria-expanded={showMore} onClick={() => setShowMore(!showMore)}>
          {showMore ? "Fewer filters" : "More filters"}
        </button>
      </div>

      <div className="chips">
        <p role="status">{results.length} {results.length === 1 ? "cake" : "cakes"}</p>
        {query && (
          <button type="button" onClick={() => setFilter("q", "")} aria-label={`Remove search: ${query}`}>
            “{query}” ✕
          </button>
        )}
        {chosen.map(({ filter, label }) => (
          <button key={filter.key} type="button" onClick={() => setFilter(filter.key, "")}
            aria-label={`Remove filter: ${label}`}>
            {label} ✕
          </button>
        ))}
        {(query || chosen.length > 0) && <button type="button" className="clear" onClick={clearAll}>Clear all</button>}
      </div>

      {results.length === 0 ? (
        <div className="empty">
          <p>No cakes match that.</p>
          <button type="button" className="button" onClick={clearAll}>Clear filters</button>
          <Link href="/#custom-order"><u>Request a custom cake</u></Link>
        </div>
      ) : (
        <ul className="cakes">
          {results.map((cake) => {
            const price = `₦${cake.price.toLocaleString("en-NG")}`;
            return (
              <li key={cake.name}>
                <div className="shot">
                  <Image src={cake.image} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" />
                </div>
                <h2>{cake.name}</h2>
                <p>From {price}</p>
                <a className="order" target="_blank" rel="noopener noreferrer"
                  aria-label={`Order ${cake.name}`}
                  href={whatsappLink(`Hello, I'd like to order ${cake.name} (from ${price}).`)}>
                  Order this
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
