"use client";

import Image from "next/image";
import { useState } from "react";

import { Dialog } from "@/components/ui/Dialog";
import { IconButton } from "@/components/ui/IconButton";
import { trailer } from "@/content/hero";

const PLAYER_URL = `https://www.youtube-nocookie.com/embed/${trailer.videoId}?autoplay=1&rel=0&hl=pt-BR`;

/**
 * Local thumbnail that opens the player in a dialog. Nothing is requested from
 * the video service until the dialog opens, and closing it removes the player.
 */
export function VideoTrailer({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group relative block w-full rounded"
      >
        <Image
          {...trailer.thumbnail}
          alt=""
          sizes="(min-width: 120rem) 496px, (min-width: 80rem) 26vw, (min-width: 48rem) 496px, 100vw"
          className="h-auto w-full rounded"
        />
        <span className="absolute inset-0 flex items-center justify-center rounded transition-colors group-hover:bg-bg/30 group-active:bg-bg/50">
          <Image
            src="/images/play-circle.svg"
            alt=""
            width={97}
            height={97}
            className="h-auto w-1/5"
          />
        </span>
        <span className="sr-only">Assistir ao trailer</span>
      </button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-label={trailer.title}
        className="m-auto w-full max-w-[min(64rem,calc((100dvh-8rem)*16/9))] flex-col gap-2 bg-bg p-2 text-text backdrop:bg-bg/90 open:flex"
      >
        <IconButton
          icon="close"
          label="Fechar vídeo"
          className="self-end"
          onClick={() => setOpen(false)}
        />
        {open && (
          <iframe
            src={PLAYER_URL}
            title={trailer.title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            // YouTube refuses to play embeds that send no referrer.
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video w-full"
          />
        )}
      </Dialog>
    </div>
  );
}
