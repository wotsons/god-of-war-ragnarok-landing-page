import { SectionTitle } from "@/components/ui/SectionTitle";
import { WEAPONS_ID } from "@/content/navigation";
import { weapons, weaponsTitle } from "@/content/weapons";

import { WeaponCard } from "./WeaponCard";

export function Weapons() {
  const titleId = `${WEAPONS_ID}-titulo`;

  return (
    <section
      id={WEAPONS_ID}
      aria-labelledby={titleId}
      className="px-4 pt-section md:px-8 xl:pt-[calc(2*var(--spacing-section))]"
    >
      {/* One column is capped at the width of a card in the design. */}
      <div className="mx-auto flex max-w-[47rem] flex-col gap-6 xl:max-w-content">
        <SectionTitle id={titleId}>{weaponsTitle}</SectionTitle>
        <ul data-reveal-group className="grid gap-4 xl:grid-cols-2">
          {weapons.map((weapon) => (
            <WeaponCard key={weapon.title} {...weapon} />
          ))}
        </ul>
      </div>
    </section>
  );
}
