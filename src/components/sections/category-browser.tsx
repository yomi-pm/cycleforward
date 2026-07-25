import { categories } from "@/data/categories"

import { Section } from "@/components/layout/section"
import { Container } from "@/components/layout/container"
import { SectionHeader } from "@/components/shared/section-header"
import { CategoryCard } from "@/components/cards/category-card"

export function CategoryBrowser() {
  return (
    <Section>
      <Container>
        <SectionHeader
          title="Browse by Category"
          description="Choose an area of sustainability you'd like to improve."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
