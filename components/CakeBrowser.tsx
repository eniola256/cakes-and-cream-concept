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

  // Occasion and Budget are always in view. The rest sit behind "More filters".
  const selects = filters.filter((filter) => filter.key !== "ready");
  const primary = selects.slice(0, 2);
  const extras = selects.slice(2);
  const readyOnly = params.get("ready") === "1";
  const hiddenCount = chosen.filter(({ filter }) => extras.includes(filter)).length;

  // The filter's name is the empty choice, so there is no separate label above.
  const renderSelect = (filter: (typeof filters)[number]) => {
    const value = params.get(filter.key) ?? "";
    return (
      <select key={filter.key} className="control" aria-label={filter.label} value={value}
        onChange={(e) => setFilter(filter.key, e.target.value)}>
        <option value="">{filter.label}</option>
        {filter.options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    );
  };

  return (
    <>
      <div className="filters">
        <div className="bar">
          {primary.map(renderSelect)}
          <button type="button" className="control toggle" aria-pressed={readyOnly}
            onClick={() => setFilter("ready", readyOnly ? "" : "1")}>
            Ready today
          </button>
          <button type="button" className="control more" aria-expanded={showMore} aria-controls="more-filters"
            onClick={() => setShowMore(!showMore)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h9m4 0h3M4 17h3m4 0h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" />
            </svg>
            {showMore ? "Fewer filters" : "More filters"}
            {hiddenCount > 0 && <span className="badge" aria-label={`${hiddenCount} applied`}>{hiddenCount}</span>}
          </button>
        </div>
        <div className="bar" id="more-filters" hidden={!showMore}>
          {extras.map(renderSelect)}
        </div>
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
