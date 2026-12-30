import CustomOrder from "@/components/CustomOrder";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Occasions from "@/components/Occasions";
import PopularCakes from "@/components/PopularCakes";

export default function Home() {
  return (
    <>
      <div className="screen">
        <Header />
        <Hero />
      </div>
      <main>
        <Occasions />
        <PopularCakes />
        <CustomOrder />
      </main>
    </>
  );
}
