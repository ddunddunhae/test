import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex w-full rounded-[var(--size-radius-200)] border-[length:var(--size-stroke-border)] border-border-default-default bg-background-default-default px-[var(--size-space-400)] py-[var(--size-space-300)] text-text-default-default text-[16px] font-sans font-medium transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-default-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-brand-default disabled:cursor-not-allowed disabled:bg-background-disabled-default disabled:border-border-disabled-default disabled:text-text-disabled-on-disabled",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
