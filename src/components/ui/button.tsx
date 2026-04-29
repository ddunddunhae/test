import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex gap-[var(--size-space-200)] items-center justify-center overflow-clip relative rounded-[var(--size-radius-200)] font-sans font-medium leading-none whitespace-nowrap transition-colors border-[length:var(--size-stroke-border)] border-solid disabled:pointer-events-none disabled:bg-background-disabled-default disabled:border-border-disabled-default disabled:text-text-disabled-on-disabled",
  {
    variants: {
      variant: {
        primary:
          "bg-background-brand-default border-border-brand-default text-text-brand-on-brand hover:bg-background-brand-hover",
        neutral:
          "bg-background-neutral-tertiary border-border-neutral-secondary text-text-default-default hover:bg-background-neutral-tertiary-hover",
        subtle:
          "bg-transparent border-transparent text-text-default-default hover:border-border-default-default",
      },
      size: {
        medium: "p-[var(--size-space-300)] text-[16px]",
        small: "p-[var(--size-space-200)] text-[14px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "medium",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, iconStart, iconEnd, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {iconStart && <span className="shrink-0 size-[16px] inline-flex items-center justify-center">{iconStart}</span>}
        {children && <span>{children}</span>}
        {iconEnd && <span className="shrink-0 size-[16px] inline-flex items-center justify-center">{iconEnd}</span>}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
