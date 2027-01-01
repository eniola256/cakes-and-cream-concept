"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import logo from "@/assets/logo.png";

const occasions = [
  { name: "All cakes", href: "/cakes" },
  { name: "Birthdays", href: "/cakes?occasion=birthday" },
  { name: "Children", href: "/cakes?for=kids" },
  { name: "Weddings", href: "/cakes?occasion=wedding" },
  { name: "Engagements", href: "/cakes?occasion=engagement" },
];

// Close the open menu, because a link can stay on the same page.
const closeMenu = (event: React.MouseEvent<HTMLElement>) =>
  event.currentTarget.closest("details")?.removeAttribute("open");

const links = [
  { name: "Express", href: "/cakes?ready=1" },
  { name: "Desserts", href: "#" },
  { name: "Custom order", href: "/#custom-order" },
];

// Inline SVGs, so no icon library is needed.
const actions = [
  {
    name: "Search",
    icon: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  },
  {
    name: "Account",
    icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" /></>,
  },
  {
    name: "Cart",
    icon: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>,
  },
];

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
      <Link href="/" className="logo">
        <Image src={logo} alt="Cakes and Cream" loading="eager" />
      </Link>

      <nav className="desktop-nav" aria-label="Main">
        <details className="dropdown">
          <summary>Cakes ▾</summary>
          <div className="panel">
            {occasions.map((item) => <Link key={item.name} href={item.href} onClick={closeMenu}>{item.name}</Link>)}
          </div>
        </details>
        {links.map((item) => <Link key={item.name} href={item.href}>{item.name}</Link>)}
      </nav>

      <div className="actions">
        {actions.map((action) => (
          <a key={action.name} href="#" className="icon-link" aria-label={action.name} title={action.name}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{action.icon}</svg>
          </a>
        ))}
        <details className="mobile-menu">
          <summary aria-label="Menu">☰</summary>
          <nav className="panel" aria-label="Mobile">
            {occasions.map((item) => <Link key={item.name} href={item.href} onClick={closeMenu}>{item.name}</Link>)}
            {links.map((item) => (
              <Link key={item.name} href={item.href} onClick={closeMenu}>{item.name}</Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
