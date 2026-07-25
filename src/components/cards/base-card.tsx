import { cn } from "@/lib/utils"

interface BaseCardProps {
  children: React.ReactNode
  className?: string
}

export function BaseCard({ children, className }: BaseCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm",
        className
      )}
    >
      {children}
    </div>
  )
}
