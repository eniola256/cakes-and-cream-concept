import type { StaticImageData } from "next/image";
import birthday from "@/assets/tile-birthday.webp";
import wedding from "@/assets/tile-wedding.webp";
import engagement from "@/assets/tile-engagement.webp";
import children from "@/assets/tile-children.webp";

export type Cake = { name: string; price: number | null; image: StaticImageData };
export type Category = { slug: string; name: string; image: StaticImageData; cakes: Cake[] };

// Placeholders until we have the real cakes. Replace name, price and image per cake.
function samples(label: string, image: StaticImageData): Cake[] {
  return [1, 2, 3, 4].map((n) => ({ name: `Sample ${label} cake ${n}`, price: null, image }));
}

export const categories: Category[] = [
  { slug: "birthdays", name: "Birthdays", image: birthday, cakes: samples("birthday", birthday) },
  { slug: "weddings", name: "Weddings", image: wedding, cakes: samples("wedding", wedding) },
  { slug: "engagements", name: "Engagements", image: engagement, cakes: samples("engagement", engagement) },
  { slug: "children", name: "Children", image: children, cakes: samples("children's", children) },
];
