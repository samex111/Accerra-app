import Image, { type StaticImageData } from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ■ Mono section label, the small kicker above every heading. */
export function Label({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-[11px] tracking-wide uppercase",
        className
      )}
    >
      <span aria-hidden className="inline-block size-[7px] bg-current" />
      {children}
    </p>
  );
}

/* Link styled as a button, with the small lilac arrow box. */
export function ArrowLink({
  href,
  children,
  variant = "ink",
  size,
  external,
  className,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
} & VariantProps<typeof buttonVariants>) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <a
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "grid size-6 place-items-center transition-transform duration-200 group-hover/button:translate-x-0.5",
          variant === "lilac" ? "bg-ink text-paper" : "bg-lilac text-ink"
        )}
      >
        <Icon className="size-3.5" strokeWidth={2.25} />
      </span>
    </a>
  );
}

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/* A photo with a thick paper border, the base unit of every collage. */
export function Frame({
  src,
  alt,
  className,
  imgClassName,
  sizes,
  preload,
  border = "border-paper",
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes: string;
  preload?: boolean;
  border?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden border-[10px] bg-paper-2", border, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        /* SVG illustrations have no blur preview; photos do. */
        placeholder={src.blurDataURL ? "blur" : "empty"}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={cn("object-cover", imgClassName)}
      />
    </div>
  );
}

/* Flat colour block. With `dither`, the colour fades in as pixels. */
export function Block({
  className,
  dither,
}: {
  className?: string;
  dither?: boolean;
}) {
  return <div aria-hidden className={cn("absolute", dither && "dither", className)} />;
}
