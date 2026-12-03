import Image from "next/image";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { REALM_ID } from "@/content/navigation";
import { realmArt, realmParagraphs, realmTitle } from "@/content/realm";

import { RealmGallery } from "./RealmGallery";

/**
 * Source order is the reading order (title, text, art, pictures). From 1280px
 * the grid places them as in the design, in fractions of its 1520px width.
 */
export function Realm() {
  const titleId = `${REALM_ID}-titulo`;

  return (
    <section
      id={REALM_ID}
      aria-labelledby={titleId}
      // The art bleeds past the column below 1280px.
      className="overflow-x-clip px-4 pt-section md:px-8 xl:pt-[calc(2*var(--spacing-section))]"
    >
      <div className="relative isolate mx-auto flex max-w-2xl flex-col gap-6 xl:grid xl:max-w-content xl:grid-cols-[368fr_722fr_404fr_26fr] xl:items-start xl:gap-0">
        <div className="flex flex-col gap-4 xl:col-start-3 xl:row-start-1 xl:pt-[24.5%]">
          <SectionTitle id={titleId}>{realmTitle}</SectionTitle>
          {realmParagraphs.map((paragraph) => (
            <p key={paragraph} data-reveal>
              {paragraph}
            </p>
          ))}
        </div>
        <Image
          {...realmArt}
          data-reveal
          alt={realmArt.alt}
          sizes="(min-width: 120rem) 1576px, (min-width: 80rem) 100vw, (min-width: 48rem) 908px, 135vw"
          // The file has wide transparent margins, centred left of the middle.
          className="pointer-events-none -my-[4%] -ml-[14%] h-auto w-[135%] max-w-none xl:absolute xl:top-[-16.7%] xl:left-[-2.7%] xl:-z-10 xl:m-0 xl:w-[103.7%]"
        />
        <RealmGallery className="xl:col-start-1 xl:row-start-1" />
      </div>
    </section>
  );
}
