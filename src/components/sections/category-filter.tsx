import Link from "next/link"
import { categories } from "@/data/categories"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { SectionHeader } from "@/components/shared/section-header"

interface CategoryFilterProps {
  categories: string[]
  activeCategory?: string
}

export function CategoryFilter() {
  return (
    <Section>
      <Container>
        <SectionHeader
          title="Where would you like to start?"
          description="Choose an area of your life and discover simple actions that make a real difference."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <Link
                key={category.slug}
                href={`/take-action/${category.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600 transition-colors group-hover:bg-green-100">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                  {category.title}
                </h3>
              </Link>
            )
          })}
        </div>
      </Container>
      <p className="mt-8 text-center text-sm text-slate-500">
        Practical actions for every lifestyle. No experience required.
      </p>
    </Section>
  )
}
