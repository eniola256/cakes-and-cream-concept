"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

// A search icon that stretches into a search field.
export default function SearchBar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  function handleToggle() {
    if (open) return form.current?.requestSubmit();
    // Render first, then focus, so phones open the keyboard on this tap.
    flushSync(() => setOpen(true));
    input.current?.focus({ preventScroll: true });
  }

  function search(event: React.FormEvent) {
    event.preventDefault();
    const query = input.current?.value.trim();
    if (!query) return input.current?.focus();
    setOpen(false);
    router.push(`/cakes?q=${encodeURIComponent(query)}`);
  }

  // Close on a click outside the field.
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!form.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <form ref={form} role="search" className={`search ${open ? "open" : ""}`} onSubmit={search}
      onKeyDown={(e) => e.key === "Escape" && open && close()}>
      <button ref={toggle} type="button" className="icon-link" aria-label="Search" aria-expanded={open}
        onClick={handleToggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
      </button>
      <input ref={input} type="search" enterKeyHint="search" aria-label="Search cakes" placeholder="Search" />
      <button type="button" className="icon-link dismiss" aria-label="Close search" onClick={close}>✕</button>
    </form>
  );
}
