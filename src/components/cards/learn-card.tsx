import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface LearnCardProps {
  title: string
  description: string
  category: string
  readTime: string
  href: string
}

export function LearnCard({
  title,
  description,
  category,
  readTime,
  href,
}: LearnCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-xl border bg-card p-6 transition hover:border-primary hover:shadow-md"
    >
      <p className="text-sm font-medium text-primary">{category}</p>

      <h3 className="mt-3 text-xl font-semibold transition group-hover:text-primary">
        {title}
      </h3>

      <p className="mt-3 text-muted-foreground">{description}</p>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{readTime}</span>

        <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </div>
    </Link>
  )
}
