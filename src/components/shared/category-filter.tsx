import Link from "next/link"

import { Button } from "@/components/ui/button"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CategoryFilterProps {
  categories: string[]
  activeCategory?: string
  search?: string
}

export function CategoryFilter({
  categories,
  activeCategory,
  search,
}: CategoryFilterProps) {
  const createHref = (category: string) => {
    const params = new URLSearchParams()

    if (category !== "all") {
      params.set("category", category)
    }

    if (search) {
      params.set("search", search)
    }

    const query = params.toString()

    return query ? `/take-action?${query}` : "/take-action"
  }

  return (
    <div className="mt-10 flex flex-wrap gap-3">
      <Link
        href={createHref("all")}
        className={cn(
          buttonVariants({
            variant: !activeCategory ? "default" : "outline",
          })
        )}
      >
        All
      </Link>

      {categories.map((category) => (
        <Link
          key={category}
          href={createHref(category)}
          className={cn(
            buttonVariants({
              variant: activeCategory === category ? "default" : "outline",
            })
          )}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </Link>
      ))}
    </div>
  )
}
