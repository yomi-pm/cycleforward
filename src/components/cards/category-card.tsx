import Link from "next/link"
import type { Category } from "@/data/categories"

interface CategoryCardProps {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = category.icon

  return (
    <Link
      href={`/take-action?category=${category.slug}`}
      className="group rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
    >
      <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
        <Icon className="h-6 w-6 text-primary" />
      </div>

      <h3 className="text-lg font-semibold transition-colors group-hover:text-primary">
        {category.name}
      </h3>

      <p className="mt-2 text-sm text-muted-foreground">
        {category.description}
      </p>

      <span className="mt-5 inline-block text-sm font-medium text-primary">
        Explore →
      </span>
    </Link>
  )
}
