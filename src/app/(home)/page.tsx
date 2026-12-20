import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

const Home = (): ReactNode => {
  return (
    <main className="mx-auto w-full max-w-330">
      <section className="flex flex-col items-center gap-8 py-4 text-center">
        <h1 className="font-display text-h1">Perfume Store</h1>
        <Button variant="gold" label="Shop Now" trail="arrow-right" />
      </section>
    </main>
  );
};

export default Home;
