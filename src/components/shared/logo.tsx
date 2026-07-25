import Link from "next/link"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  href?: string
  showIcon?: boolean
}

export function Logo({ className, href = "/", showIcon = true }: LogoProps) {
  const content = (
    <div
      className={cn(
        "flex items-center gap-3 transition-opacity hover:opacity-90",
        className
      )}
    >
      {showIcon && (
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
          <span className="text-lg font-bold">↻</span>
        </div>
      )}

      <div className="flex flex-col leading-none">
        <span className="font-heading text-xl font-extrabold tracking-tight text-foreground">
          CycleForward
        </span>

        <span className="text-xs text-muted-foreground">
          Sustainability for Everyone
        </span>
      </div>
    </div>
  )

  return <Link href={href}>{content}</Link>
}
