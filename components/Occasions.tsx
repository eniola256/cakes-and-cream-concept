import Image from "next/image";
import Link from "next/link";
import birthday from "@/assets/tile-birthday.webp";
import wedding from "@/assets/tile-wedding.webp";
import engagement from "@/assets/tile-engagement.webp";
import children from "@/assets/tile-children.webp";

const occasions = [
  { name: "Birthdays", query: "occasion=birthday", image: birthday },
  { name: "Weddings", query: "occasion=wedding", image: wedding },
  { name: "Engagements", query: "occasion=engagement", image: engagement },
  { name: "Children", query: "for=kids", image: children },
];

export default function Occasions() {
  return (
    <section id="occasions" className="occasions" aria-labelledby="occasions-title">
      <h2 id="occasions-title">
        Whatever you&rsquo;re celebrating,
        <br />
        we&rsquo;ve got you covered.
      </h2>
      <ul className="tiles">
        {occasions.map((item) => (
          <li key={item.name}>
            <Link href={`/cakes?${item.query}`} className="tile">
              {/* alt is empty because the label below already names the link */}
              <Image src={item.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" />
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
