import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-purple-500/30 focus:ring-offset-0 focus:border-purple-500 focus:shadow-lg focus:shadow-purple-500/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/30 focus-visible:ring-offset-0 focus-visible:border-purple-500 focus-visible:shadow-lg focus-visible:shadow-purple-500/30 transition-all disabled:cursor-not-allowed disabled:opacity-50",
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
