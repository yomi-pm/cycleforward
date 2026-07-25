import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface StoryCardProps {
  title: string
  excerpt: string
  location: string
  category: string
  href: string
}

export function StoryCard({
  title,
  excerpt,
  location,
  category,
  href,
}: StoryCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-xl border bg-card p-6 transition hover:border-primary hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          {category}
        </span>

        <span className="text-xs text-muted-foreground">{location}</span>
      </div>

      <h3 className="mt-5 text-xl font-semibold transition group-hover:text-primary">
        {title}
      </h3>

      <p className="mt-3 text-muted-foreground">{excerpt}</p>

      <div className="mt-6 flex items-center gap-2 text-primary">
        Read story
        <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </div>
    </Link>
  )
}
