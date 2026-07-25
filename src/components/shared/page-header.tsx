import { cn } from "@/lib/utils"

interface PageHeaderProps {
  title: string
  description: string
  className?: string
}

export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
        {title}
      </h1>

      <p className="mt-6 text-lg leading-8 text-slate-600">{description}</p>
    </div>
  )
}
