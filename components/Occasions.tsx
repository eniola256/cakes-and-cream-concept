import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/categories";

export default function Occasions() {
  return (
    <section id="occasions" className="occasions" aria-labelledby="occasions-title">
      <h2 id="occasions-title">
        Whatever you&rsquo;re celebrating,
        <br />
        we&rsquo;ve got you covered.
      </h2>
      <ul className="tiles">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link href={`/cakes/${category.slug}`} className="tile">
              {/* alt is empty because the label below already names the link */}
              <Image src={category.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" />
              <span>{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
