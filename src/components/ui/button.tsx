"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-noor-gold text-noor-text hover:bg-noor-taupe/90 focus-visible:ring-noor-gold",
        secondary: "border border-noor-cream text-noor-text hover:border-noor-gold hover:text-noor-gold focus-visible:ring-noor-gold",
        ghost: "text-noor-text hover:text-noor-gold",
      },
      size: {
        sm: "h-9 px-4 text-xs uppercase tracking-[0.3em]",
        md: "h-11 px-6 text-xs uppercase tracking-[0.35em]",
        lg: "h-12 px-8 text-xs uppercase tracking-[0.4em]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
