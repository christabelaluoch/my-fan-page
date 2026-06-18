import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home() {
  return (
    <main>
      <Hero
        title="My Greatest Cartoons Of All Times"
        tagline="A few cartoons that will never run out of style."
      />
      <CardGrid items={items} />
    </main>
  );
}
