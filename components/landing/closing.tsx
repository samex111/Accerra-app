import Link from "next/link";
import { AMark, Wordmark } from "@/components/brand/logo";
import { ArrowLink, Block, Container, Frame, Label } from "@/components/brand/primitives";
import { socialIcons } from "@/components/brand/social-icons";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq, nav, navHref, site } from "@/lib/content";
import { img } from "@/lib/images";

export function Faq() {
  return (
    <section id="faq" className="grain-paper scroll-mt-12 pb-24 sm:pb-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div data-reveal>
            <Label className="mb-5">Questions</Label>
            <h2 className="display text-[clamp(2.8rem,5.6vw,4.8rem)]">Straight answers.</h2>
            <div className="relative mt-10 hidden h-60 max-w-sm lg:block">
              <Block className="right-0 bottom-0 h-[70%] w-[55%] bg-rose" />
              <Frame
                src={img.faq}
                alt="A kite above city rooftops at dusk"
                sizes="360px"
                className="absolute top-0 left-0 h-52 w-[85%]"
              />
            </div>
          </div>
          <Accordion data-reveal defaultValue={["q-0"]}>
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`q-${i}`} className="border-line first:border-ink">
                <AccordionTrigger className="py-5 text-lg font-medium tracking-tight sm:text-xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}

export function Join() {
  return (
    <section id="join" className="grain-paper scroll-mt-12 pb-24 sm:pb-32">
      <Container>
        <div data-reveal className="grid lg:grid-cols-[1.75fr_1fr]">
          <div className="speckle relative grid gap-8 bg-paper-2 px-6 py-10 sm:grid-cols-[1.2fr_1fr] sm:px-10 sm:py-14">
            <div>
              <Label className="mb-8">Plug in</Label>
              <h2 className="display text-[clamp(2.4rem,4.4vw,3.6rem)]">Get started with Aceraa.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                Sign in with Google, tell Aceraa your class, exam and daily time, and start
                practising. It learns how you think from your first answer.
              </p>
              <div className="mt-8">
                <ArrowLink href={site.joinUrl} size="lg">
                  Get started
                </ArrowLink>
              </div>
            </div>
            <div className="relative hidden min-h-56 sm:block">
              <Block className="top-0 left-[8%] h-[62%] w-[55%] bg-coral" />
              <Block dither className="top-[62%] left-[8%] h-[16%] w-[55%] rotate-180 bg-coral" />
              <Block className="top-[18%] right-0 h-[70%] w-[46%] bg-paper" />
              <Frame
                src={img.join}
                alt="Mountains at sunrise"
                sizes="240px"
                className="absolute top-[12%] left-[22%] h-[76%] w-[62%]"
              />
            </div>
          </div>
          <div className="speckle bg-sand px-6 py-10 sm:px-10 sm:py-14">
            <h3 className="mt-0 text-2xl font-semibold tracking-tight lg:mt-[3.25rem]">For parents and teachers</h3>
            <p className="mt-3 leading-relaxed text-ink/75">
              Aceraa works beside coaching, not against it. If you teach Physics and want to help
              check diagnoses, we would love to hear from you.
            </p>
            {site.contactEmail && (
              <div className="mt-6">
                <ArrowLink href={`mailto:${site.contactEmail}`} variant="paper">
                  Write to us
                </ArrowLink>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="grain overflow-hidden text-paper">
      <Container className="pt-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_3fr]">
          <div className="relative h-28 w-40 overflow-hidden bg-lilac text-ink">
            <Block dither className="bottom-0 left-0 h-1/2 w-full bg-clay" />
            <span className="absolute inset-0 grid place-items-center">
              <AMark className="size-14" />
            </span>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            {[nav.slice(0, 3), nav.slice(3, 6), nav.slice(6)].map((col, i) => (
              <ul key={i} className="space-y-3">
                <li className="text-[13px] text-paper/60">{["Start here", "Product", "More"][i]}</li>
                {col.map((n) => (
                  <li key={n.href}>
                    <Link href={navHref(n.href)} className="mono-link text-[12px]">
                      {n.label}
                    </Link>
                  </li>
                ))}
                {i === 2 && (
                  <li>
                    <Link href="/physics" className="mono-link text-[12px]">
                      JEE Physics guides
                    </Link>
                  </li>
                )}
              </ul>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-paper/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-[13px] text-paper/70">
            The intelligence layer for every student. Starting with JEE Physics, built in India.
          </p>
          <ArrowLink href={site.joinUrl} variant="paper">
            Get started
          </ArrowLink>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 pt-6 pb-6 text-[12px] text-paper/50">
          <p>© {year} Aceraa</p>
          <div className="flex items-center gap-5">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  <Icon className="size-[18px]" />
                </a>
              );
            })}
            {site.contactEmail && (
              <a href={`mailto:${site.contactEmail}`} className="mono-link text-paper/80">
                {site.contactEmail}
              </a>
            )}
          </div>
        </div>
      </Container>

      {/* The giant wordmark, cropped by the page edge. */}
      <div aria-hidden className="border-t border-paper/10 px-3 pt-6 sm:px-6">
        <Wordmark className="flex translate-y-[16%] justify-center text-[27vw] leading-[0.8] whitespace-nowrap text-paper" />
      </div>
    </footer>
  );
}
