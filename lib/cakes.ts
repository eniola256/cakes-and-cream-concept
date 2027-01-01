import type { StaticImageData } from "next/image";
import pink from "@/assets/tile-birthday.webp";
import ivory from "@/assets/tile-wedding.webp";
import gold from "@/assets/tile-engagement.webp";
import sky from "@/assets/tile-children.webp";
import tallPink from "@/assets/birthday.webp";
import tallIvory from "@/assets/wedding.webp";
import tallGold from "@/assets/engagement.webp";

export type Cake = {
  name: string;
  occasion: "birthday" | "wedding" | "engagement" | "sports" | "other";
  audience: "adults" | "kids";
  layers: number;
  price: number;
  finish: "buttercream" | "fondant";
  ready: boolean;
  image: StaticImageData;
};

// SAMPLE DATA: invented cakes and prices, only to show how the filters work.
// Replace with the business's product list.
type Row = [Cake["occasion"], Cake["audience"], number, number, Cake["finish"], boolean, StaticImageData];

const rows: Row[] = [
  ["birthday", "adults", 1, 22000, "buttercream", true, pink],
  ["birthday", "adults", 2, 38000, "buttercream", true, pink],
  ["birthday", "adults", 2, 55000, "fondant", false, pink],
  ["birthday", "adults", 3, 95000, "buttercream", false, tallPink],
  ["birthday", "adults", 4, 165000, "fondant", false, tallPink],
  ["birthday", "kids", 1, 25000, "buttercream", true, sky],
  ["birthday", "kids", 2, 48000, "buttercream", false, sky],
  ["birthday", "kids", 2, 78000, "fondant", false, sky],
  ["birthday", "kids", 3, 125000, "fondant", false, sky],
  ["wedding", "adults", 2, 85000, "buttercream", false, ivory],
  ["wedding", "adults", 3, 145000, "fondant", false, tallIvory],
  ["wedding", "adults", 4, 230000, "fondant", false, tallIvory],
  ["engagement", "adults", 2, 90000, "fondant", false, gold],
  ["engagement", "adults", 3, 155000, "fondant", false, tallGold],
  ["engagement", "adults", 4, 210000, "fondant", false, tallGold],
  ["sports", "kids", 1, 30000, "buttercream", true, sky],
  ["sports", "adults", 2, 62000, "buttercream", false, ivory],
  ["sports", "adults", 3, 88000, "fondant", false, tallIvory],
  ["other", "adults", 1, 18000, "buttercream", true, ivory],
  ["other", "adults", 1, 28000, "buttercream", true, gold],
  ["other", "adults", 2, 45000, "buttercream", true, pink],
  ["other", "kids", 1, 20000, "buttercream", true, sky],
  ["other", "kids", 2, 52000, "fondant", false, sky],
  ["other", "adults", 2, 72000, "fondant", false, gold],
];

// Step through the rows in sevens so identical sample photos don't sit together.
const mixed = rows.map((_, i) => rows[(i * 7) % rows.length]);

export const cakes: Cake[] = mixed.map(
  ([occasion, audience, layers, price, finish, ready, image], i) => ({
    name: `Sample cake ${String(i + 1).padStart(2, "0")}`,
    occasion, audience, layers, price, finish, ready, image,
  }),
);
