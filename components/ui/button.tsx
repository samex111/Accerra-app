// shadcn/ui Button (base-nova style), restyled for Aceraa.
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2.5 border text-[13px] font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/70 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        /* dark chip, for paper sections */
        ink: "border-ink bg-ink text-paper hover:bg-ink-2 shadow-[0_2px_0_var(--lilac)]",
        /* light chip, for ink sections */
        paper: "border-paper bg-paper text-ink hover:bg-white shadow-[0_2px_0_var(--lilac)]",
        /* the one loud button: join the beta */
        lilac: "border-lilac bg-lilac text-ink hover:bg-[#d3bdf6]",
        outline: "border-current bg-transparent hover:bg-current/10",
        ghost: "border-transparent bg-transparent hover:bg-current/10",
        link: "border-transparent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 pl-3 pr-1.5",
        sm: "h-8 pl-2.5 pr-1 text-xs",
        lg: "h-11 pl-4 pr-2 text-sm",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "ink",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
