import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { categories } from "@/lib/categories";

export const metadata: Metadata = { title: "All cakes: redesign concept" };

export default function AllCakesPage() {
  return (
    <div className="subpage">
      <Header />
      <main className="category">
        <Link href="/" className="back">← Home</Link>
        <h1>All cakes</h1>
        {categories.map((category) => (
          <section key={category.slug} className="group">
            <h2><Link href={`/cakes/${category.slug}`}>{category.name} →</Link></h2>
            <ul className="cakes">
              {category.cakes.map((cake) => (
                <li key={cake.name}>
                  <Image src={cake.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" />
                  <h3>{cake.name}</h3>
                  <p>{cake.price === null ? "Price to be added" : `From ₦${cake.price.toLocaleString("en-NG")}`}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  );
}
