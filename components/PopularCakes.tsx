import Image from "next/image";
import Link from "next/link";
import birthday from "@/assets/popular-birthday.webp";
import engagement from "@/assets/popular-engagement.webp";
import wedding from "@/assets/popular-wedding.webp";

// Sample cakes: names are descriptive and there are no prices until we have real ones.
const cakes = [
  { tag: "Birthday", name: "Black & Gold Birthday", image: birthday },
  { tag: "Engagement", name: "Coral Bead Traditional", image: engagement },
  { tag: "Wedding", name: "White Rose Wedding", image: wedding },
];

export default function PopularCakes() {
  return (
    <section className="popular" aria-labelledby="popular-title">
      <h2 id="popular-title">Popular cakes</h2>
      <ul>
        {cakes.map((cake) => (
          <li key={cake.name}>
            <span className="tag">{cake.tag}</span>
            <div className="shot">
              <Image src={cake.image} alt={`${cake.name} cake`} fill sizes="(max-width: 900px) 90vw, 33vw" />
            </div>
            <h3>{cake.name}</h3>
            <p>Price on request</p>
          </li>
        ))}
      </ul>
      <Link href="/cakes" className="button">See all cakes</Link>
    </section>
  );
}
