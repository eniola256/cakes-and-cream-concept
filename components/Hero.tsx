"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import birthday from "@/assets/birthday.webp";
import wedding from "@/assets/wedding.webp";
import engagement from "@/assets/engagement.webp";

const cakes = [
  { name: "Birthday", image: birthday },
  { name: "Wedding", image: wedding },
  { name: "Engagement", image: engagement },
];

export default function Hero() {
  // One piece of state drives which cake is showing.
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduceMotion) return;

    const timer = setInterval(() => {
      setSlide(({ active }) => ({ active: (active + 1) % cakes.length, previous: active }));
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="hero">
      <div className="copy">
        <h1>Cake for every occasion.</h1>
        <Link href="/cakes" className="button">Order a cake</Link>
      </div>

      {cakes.map((cake, i) => (
        <div
          key={cake.name}
          className={`cake ${i === active ? "is-active" : i === previous ? "is-leaving" : ""}`}
          aria-hidden={i !== active}
        >
          <Image
            src={cake.image}
            alt={`${cake.name} cake`}
            fill
            sizes="(max-width: 700px) 120vw, 50vw"
            loading="eager"
          />
        </div>
      ))}

      <button type="button" className="pause" onClick={() => setPaused(!paused)}>
        {paused ? "Play" : "Pause"}
      </button>
      <p className="concept">Redesign concept · AI cake images</p>
    </section>
  );
}
