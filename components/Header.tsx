"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import logo from "@/assets/logo.png";

const occasions = ["Birthdays", "Children", "Weddings", "Engagements", "Butter cream", "Cupcakes"];
const links = ["Express", "Desserts", "Custom order"];

// Links point to "#" until those pages exist.
export default function Header() {
  const header = useRef<HTMLElement>(null);

  // Close an open menu on an outside click or the Escape key.
  useEffect(() => {
    function close(event: PointerEvent | KeyboardEvent) {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;

      header.current?.querySelectorAll("details[open]").forEach((menu) => {
        if (event instanceof PointerEvent && menu.contains(event.target as Node)) return;
        menu.removeAttribute("open");
      });
    }

    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <header className="header" ref={header}>
      <a href="#" className="logo">
        <Image src={logo} alt="Cakes and Cream" loading="eager" />
      </a>

      <nav className="desktop-nav" aria-label="Main">
        <details className="dropdown">
          <summary>Cakes ▾</summary>
          <div className="panel">
            {occasions.map((item) => <a key={item} href="#">{item}</a>)}
          </div>
        </details>
        {links.map((item) => <a key={item} href="#">{item}</a>)}
      </nav>

      <div className="actions">
        <a href="#" className="desktop-only">Search</a>
        <a href="#" className="desktop-only">Account</a>
        <a href="#">Cart (0)</a>
        <details className="mobile-menu">
          <summary aria-label="Menu">☰</summary>
          <nav className="panel" aria-label="Mobile">
            {[...occasions, ...links, "Search", "Account"].map((item) => (
              <a key={item} href="#">{item}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
