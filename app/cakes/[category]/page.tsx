import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { categories } from "@/lib/categories";

type Props = { params: Promise<{ category: string }> };

// Prebuild one page per category. Unknown names show the 404 page.
export function generateStaticParams() {
  return categories.map(({ slug }) => ({ category: slug }));
}

async function findCategory(params: Props["params"]) {
  const { category } = await params;
  return categories.find(({ slug }) => slug === category) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await findCategory(params);
  return { title: `${name} cakes: redesign concept` };
}

export default async function CategoryPage({ params }: Props) {
  const { slug, name, cakes } = await findCategory(params);

  return (
    <div className="subpage">
      {/* key closes any open menu when moving between categories */}
      <Header key={slug} />
      <main className="category">
        <Link href="/#occasions" className="back">← All occasions</Link>
        <h1>{name}</h1>
        <ul className="cakes">
          {cakes.map((cake) => (
            <li key={cake.name}>
              <Image src={cake.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" />
              <h2>{cake.name}</h2>
              <p>{cake.price === null ? "Price to be added" : `From ₦${cake.price.toLocaleString("en-NG")}`}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
