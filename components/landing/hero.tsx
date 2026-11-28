import { img } from "@/lib/images";
import { ArrowLink, Block, Frame, Label } from "@/components/brand/primitives";
import { hero, site } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden text-paper">
      <div className="mx-auto grid min-h-[100svh] max-w-[1440px] items-center gap-12 pt-24 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-16">
        {/* Collage: layered paper, colour and photo, bleeding off the left edge. */}
        <div className="slide-in relative order-2 mr-5 aspect-[5/4] lg:order-1 lg:mr-0" style={{ ["--d" as string]: 1 }}>
          <Block className="top-[6%] left-0 h-[80%] w-[86%] bg-paper" />
          <Block className="top-[13%] left-[22%] h-[66%] w-[64%] bg-sky" />
          <Block className="top-0 left-[86%] h-[44%] w-[5.5%] bg-clay" />
          <Block className="top-0 left-[86%] h-[30%] w-[5.5%] bg-lilac" />
          <Block dither className="top-[18%] left-[86%] h-[16%] w-[5.5%] bg-clay" />
          <Frame
            src={img.hero}
            alt="A student sketching on a tablet in a field of pink flowers"
            preload
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="absolute top-[24%] left-0 h-[58%] w-[73%] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]"
            imgClassName="object-[50%_62%]"
          />
          <Block className="top-[79%] left-0 h-[13%] w-[29%] bg-rose" />
          <Block dither className="top-[79%] left-0 h-[13%] w-[14%] -scale-y-100 bg-coral" />
        </div>

        <div className="order-1 px-5 sm:px-8 lg:order-2 lg:pr-12 lg:pl-0">
          <Label className="rise mb-6 text-paper/70">{hero.kicker}</Label>
          {/* Taller line height than .display, so ascenders and descenders never touch. */}
          <h1 className="display rise text-[clamp(3rem,6.4vw,6rem)] !leading-[1.06]" style={{ ["--d" as string]: 1 }}>
            {hero.title.map((line, i) => (
              <span key={i} className="block">
                {line.map((part) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <span key={part.key} className="text-lilac">
                      {part.key}
                    </span>
                  )
                )}
              </span>
            ))}
          </h1>
          <div className="rise mt-8 max-w-xl border-t border-paper/25 pt-6" style={{ ["--d" as string]: 2 }}>
            <p className="text-[15px] leading-relaxed text-paper/80 sm:text-base">{hero.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ArrowLink href={site.joinUrl} variant="lilac">
                Join the beta
              </ArrowLink>
              <ArrowLink href="#film" variant="paper">
                Watch the film
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
