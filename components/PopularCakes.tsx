import Image from "next/image";
import chocolate from "@/assets/popular-chocolate-delight.webp";
import ombre from "@/assets/popular-brown-ombre.webp";
import roses from "@/assets/popular-roses-garden.webp";

// Names, starting prices and photos as shown on cakesandcream.ng on 29 Dec 2026.
const cakes = [
  { name: "Chocolate Delight", price: 49400, image: chocolate },
  { name: "Brown Ombre", price: 36000, image: ombre },
  { name: "Roses Garden", price: 18700, image: roses },
];

export default function PopularCakes() {
  return (
    <section className="popular" aria-labelledby="popular-title">
      <h2 id="popular-title">Popular cakes</h2>
      <ul>
        {cakes.map((cake) => (
          <li key={cake.name}>
            <Image src={cake.image} alt={`${cake.name} cake`} sizes="(max-width: 700px) 340px, 33vw" />
            <h3>{cake.name}</h3>
            <p>From ₦{cake.price.toLocaleString("en-NG")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
