import { SectionTitle } from "@/components/ui/SectionTitle";
import { heroes, heroesTitle } from "@/content/heroes";
import { HEROES_ID } from "@/content/navigation";

import { HeroCard } from "./HeroCard";
import { HeroCarousel } from "./HeroCarousel";

export function Heroes() {
  const titleId = `${HEROES_ID}-titulo`;

  return (
    <section
      id={HEROES_ID}
      aria-labelledby={titleId}
      className="px-4 pt-section md:px-8"
    >
      <div className="mx-auto flex max-w-content flex-col gap-6">
        <SectionTitle id={titleId} className="text-center">
          {heroesTitle}
        </SectionTitle>
        <HeroCarousel>
          {heroes.map((hero) => (
            <HeroCard key={hero.name} {...hero} />
          ))}
        </HeroCarousel>
      </div>
    </section>
  );
}
