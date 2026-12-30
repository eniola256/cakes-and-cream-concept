import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Occasions from "@/components/Occasions";

export default function Home() {
  return (
    <>
      <div className="screen">
        <Header />
        <Hero />
      </div>
      <main>
        <Occasions />
      </main>
    </>
  );
}
