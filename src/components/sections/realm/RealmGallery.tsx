"use client";

import Image from "next/image";
import { useState } from "react";

import { MediaDialog } from "@/components/ui/MediaDialog";
import { REALM_SHOT_SIZE, type RealmShot, realmShots } from "@/content/realm";

/**
 * Three thumbnails that open the picture in a dialog. The large version is only
 * rendered, and therefore requested, while the dialog is open.
 */
export function RealmGallery({ className }: { className?: string }) {
  const [shot, setShot] = useState<RealmShot | null>(null);

  return (
    <div className={className}>
      <ul
        data-reveal-group
        className="grid grid-cols-3 gap-2 md:gap-4 xl:grid-cols-1 xl:gap-5"
      >
        {realmShots.map((item) => (
          <li key={item.src} data-reveal>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setShot(item)}
              // Opaque, so the boat art does not show through a dimmed picture.
              className="group relative block aspect-video w-full overflow-hidden rounded bg-bg"
            >
              <Image
                src={item.src}
                {...REALM_SHOT_SIZE}
                alt=""
                sizes="(min-width: 120rem) 368px, (min-width: 80rem) 24vw, (min-width: 48rem) 224px, 33vw"
                // Dimmed only where hovering can bring the picture back.
                className="size-full object-cover transition duration-(--duration-hover) ease-cinematic motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110 [@media(hover:hover)]:not-group-hover:not-group-focus-visible:opacity-50"
              />
              <span className="absolute inset-0 rounded border border-transparent transition-colors group-hover:border-accent group-focus-visible:border-accent" />
              <span className="sr-only">Ampliar: {item.description}</span>
            </button>
          </li>
        ))}
      </ul>

      <MediaDialog
        open={shot !== null}
        onClose={() => setShot(null)}
        title={shot?.description ?? ""}
        closeLabel="Fechar imagem"
      >
        {shot && (
          <Image
            key={shot.src}
            src={shot.src}
            {...REALM_SHOT_SIZE}
            alt={shot.description}
            sizes="(min-width: 64rem) 64rem, 100vw"
            loading="eager"
            // Fixes the space before the file arrives; resized files round
            // their height, which would otherwise move it by a fraction.
            className="aspect-video w-full rounded bg-surface object-cover"
          />
        )}
      </MediaDialog>
    </div>
  );
}
