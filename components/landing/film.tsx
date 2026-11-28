"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import sunflower from "@/assets/sunflower-field.png";
import { Block, Label } from "@/components/brand/primitives";
import { site } from "@/lib/content";

/* YouTube facade: a still image and a play button. The real player
   (about 1 MB of script) loads only when someone presses play. */
export function Film() {
  const [playing, setPlaying] = useState(false);
  const id = site.filmYoutubeId;

  return (
    <section id="film" className="grain scroll-mt-12 pb-24 text-paper sm:pb-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div data-reveal className="mb-10 flex flex-col gap-4 border-t border-paper/20 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Label className="mb-4 text-paper/70">The film</Label>
            <h2 className="display text-[clamp(2.6rem,5vw,4.4rem)]">Why we are building Aceraa.</h2>
          </div>
          <p className="max-w-sm text-paper/70">
            No two students think, learn or grow the same way. Two minutes on the vision, and
            the product behind it.
          </p>
        </div>

        <div data-reveal className="relative">
          <Block className="-top-4 -left-4 h-1/2 w-1/3 bg-lilac sm:-top-6 sm:-left-6" />
          <Block dither className="-top-4 -left-4 h-1/2 w-[8%] bg-clay sm:-top-6 sm:-left-6" />
          <Block className="-right-4 -bottom-4 h-1/3 w-1/4 bg-rose sm:-right-6 sm:-bottom-6" />

          <div className="relative aspect-video overflow-hidden border-[10px] border-paper bg-ink-2">
            {playing && id ? (
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
                title="Aceraa: the film"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => id && setPlaying(true)}
                disabled={!id}
                aria-label={id ? "Play the Aceraa film" : "The Aceraa film is coming soon"}
                className="group absolute inset-0 cursor-pointer disabled:cursor-default"
              >
                <Image
                  src={sunflower}
                  alt=""
                  fill
                  sizes="(min-width: 1240px) 1180px, 100vw"
                  placeholder="blur"
                  className="object-cover object-[50%_70%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span aria-hidden className="absolute inset-0 bg-ink/35" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="flex items-center gap-4">
                    <span className="grid size-16 place-items-center bg-lilac text-ink transition-transform duration-300 group-hover:scale-110 sm:size-20">
                      <Play className="ml-1 size-6 fill-current sm:size-7" />
                    </span>
                    <span className="display text-left text-3xl sm:text-5xl">
                      {id ? "Watch the film" : "Film premieres soon"}
                    </span>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
