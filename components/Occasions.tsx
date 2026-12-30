import Image from "next/image";
import birthday from "@/assets/tile-birthday.webp";
import wedding from "@/assets/tile-wedding.webp";
import engagement from "@/assets/tile-engagement.webp";
import children from "@/assets/tile-children.webp";

const occasions = [
  { name: "Birthdays", image: birthday },
  { name: "Weddings", image: wedding },
  { name: "Engagements", image: engagement },
  { name: "Children", image: children },
];

export default function Occasions() {
  return (
    <section id="occasions" className="occasions" aria-labelledby="occasions-title">
      <h2 id="occasions-title">What are you celebrating?</h2>
      <ul className="tiles">
        {occasions.map((occasion) => (
          <li key={occasion.name}>
            {/* "#" until the category pages exist */}
            <a href="#" className="tile">
              {/* alt is empty because the label below already names the link */}
              <Image src={occasion.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" />
              <span>{occasion.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
