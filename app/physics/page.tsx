import Link from "next/link";
import type { Metadata } from "next";

import { Container, Label } from "@/components/brand/primitives";
import { SiteFooter } from "@/components/landing/closing";
import { SiteHeader } from "@/components/landing/site-header";
import { guideHref, physicsChapters } from "@/lib/guides";
import { hubJsonLd, shareImage } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "JEE Physics chapter guides: concepts, mistakes and solved PYQs";
const description =
  "Free JEE Physics chapter guides from Aceraa: every chapter broken into skills, with NCERT definitions, interactive labs, common mistakes and solved JEE Main PYQs.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/physics" },
  openGraph: { url: "/physics", title, description, ...shareImage.openGraph },
  twitter: { ...shareImage.twitter, title, description },
};

export default function PhysicsHub() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hubJsonLd(physicsChapters) }} />
      <SiteHeader />
      <main>
        <header id="top" className="grain pt-24 pb-16 text-paper sm:pt-28 sm:pb-20">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-10 font-mono text-[11px] text-paper/60 uppercase">
              <ol className="flex items-center gap-2">
                <li><Link href="/" className="hover:text-paper">Aceraa</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-paper">JEE Physics</li>
              </ol>
            </nav>
            <Label className="mb-6 text-paper/70">Free chapter guides</Label>
            <h1 className="display max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)]">JEE Physics, one chapter at a time.</h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/80">
              Each guide is built from Aceraa&apos;s knowledge graph: the chapter broken into single
              skills and the prerequisites between them, NCERT&apos;s own definitions, interactive
              labs, the mistakes students actually make, and solved JEE Main PYQs.
            </p>
          </Container>
        </header>

        <section className="grain-paper py-20 sm:py-28">
          <Container>
            <ol className="border-t border-ink">
              {physicsChapters.map((c) => (
                <li key={c.slug} className="border-b border-line">
                  {c.live ? (
                    <a href={guideHref(c.slug)} className="group flex items-baseline gap-5 py-4">
                      <span className="w-7 font-mono text-[11px] text-ink/70">{String(c.order).padStart(2, "0")}</span>
                      <span className="display text-[clamp(1.8rem,3vw,2.6rem)] transition-transform duration-300 group-hover:translate-x-1">
                        {c.title}
                      </span>
                      <span className="ml-auto bg-lilac px-2 py-1 font-mono text-[10px] uppercase">Read the guide</span>
                    </a>
                  ) : (
                    <div className="flex items-baseline gap-5 py-4 text-ink/55">
                      <span className="w-7 font-mono text-[11px]">{String(c.order).padStart(2, "0")}</span>
                      <span className={cn("display text-[clamp(1.8rem,3vw,2.6rem)]")}>{c.title}</span>
                      <span className="ml-auto font-mono text-[10px] uppercase">Guide coming</span>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
