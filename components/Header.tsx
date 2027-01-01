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
        <a href="#" className="desktop-only">Search</a>
        <a href="#" className="desktop-only">Account</a>
        <a href="#">Cart (0)</a>
        <details className="mobile-menu">
          <summary aria-label="Menu">☰</summary>
          <nav className="panel" aria-label="Mobile">
            {occasions.map((item) => <Link key={item.name} href={item.href} onClick={closeMenu}>{item.name}</Link>)}
            {links.map((item) => (
              <Link key={item.name} href={item.href} onClick={closeMenu}>{item.name}</Link>
            ))}
            {["Search", "Account"].map((item) => <a key={item} href="#">{item}</a>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
