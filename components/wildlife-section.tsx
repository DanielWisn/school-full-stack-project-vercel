"use client";

import { wildlifeData } from "@/lib/data";
import { isWildlife } from "@/lib/types";
import { WildlifeCard, GenericListItem } from "@/components/wildlife-card";
import type { Wildlife } from "@/lib/types";

export function WildlifeSection() {
  const validAnimals = wildlifeData.filter((item): item is Wildlife =>
    isWildlife(item)
  );

  return (
    <section
      id="wildlife"
      className="bg-background py-20 md:py-28"
      aria-labelledby="wildlife-heading"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12 text-center md:mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Discover
          </p>
          <h2
            id="wildlife-heading"
            className="mt-2 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance"
          >
            Wildlife of Bialowieza
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
            {
              "Home to some of Europe's rarest and most magnificent creatures, our primeval forest shelters species found nowhere else on the continent."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {validAnimals.map((animal) => (
            <GenericListItem<Wildlife>
              key={animal.id}
              item={animal}
              renderItem={(a) => <WildlifeCard animal={a} />}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
