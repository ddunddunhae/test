import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[140px] w-full rounded-[var(--size-radius-200)] border-[length:var(--size-stroke-border)] border-border-default-default bg-background-default-default px-[var(--size-space-400)] py-[var(--size-space-300)] text-text-default-default text-[16px] font-sans font-medium transition-colors placeholder:text-text-default-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-brand-default disabled:cursor-not-allowed disabled:bg-background-disabled-default disabled:border-border-disabled-default disabled:text-text-disabled-on-disabled resize-y",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
