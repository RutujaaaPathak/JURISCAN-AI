import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Supreme Court crimson with a brass hairline (redesign `.btn-court-primary`).
        default:
          "border-brass/45 bg-gradient-to-br from-maroon to-maroon-deep font-semibold text-white shadow-[0_1px_3px_rgba(0,0,0,0.2),0_3px_10px_rgba(122,25,38,0.28)] hover:-translate-y-px hover:border-brass/80 hover:from-[#912230] hover:to-[#6E1723] hover:shadow-[0_4px_16px_rgba(122,25,38,0.4)]",
        // White surface with brass hairline; hover tints to maroon (redesign `.btn-dark-secondary`).
        outline:
          "border-brass/40 bg-card font-semibold text-foreground shadow-xs hover:-translate-y-px hover:border-brass/70 hover:bg-parchment hover:text-primary",
        // Antique cream with brass hairline for low-emphasis actions.
        secondary:
          "border-brass/30 bg-secondary text-secondary-foreground hover:border-brass/55 hover:bg-ivory hover:text-primary",
        ghost: "text-foreground/80 hover:bg-ivory hover:text-primary",
        destructive:
          "border-destructive/25 bg-destructive/10 text-destructive hover:border-destructive/40 hover:bg-destructive/15",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 gap-2 px-4 text-sm",
        xs: "h-6 gap-1 rounded-md px-2 text-xs",
        sm: "h-8 gap-1.5 rounded-md px-3 text-xs font-medium",
        lg: "h-11 gap-2 px-5 text-sm font-semibold",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md",
        "icon-sm": "size-8 rounded-md",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
