import {
  getAllActions,
  getCategories,
  getFeaturedActions,
  getFilteredActions,
} from "@/lib/actions"

import { PageHeader } from "@/components/shared/page-header"
import { ActionSearch } from "@/components/shared/action-search"
import { CategoryFilter } from "@/components/shared/category-filter"
import { ActionList } from "@/components/sections/action-list"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"

interface TakeActionPageProps {
  searchParams: Promise<{
    category?: string
    search?: string
  }>
}

export default async function TakeActionPage({
  searchParams,
}: TakeActionPageProps) {
  const { category, search } = await searchParams

  const categories = getCategories()
  const featuredActions = getFeaturedActions()
  const filteredActions = getFilteredActions({
    category,
    search,
  })

  const totalActions = getAllActions().length

  const resultTitle = (() => {
    if (category && search) {
      return `Showing ${filteredActions.length} ${category} action${
        filteredActions.length === 1 ? "" : "s"
      } matching "${search}"`
    }

    if (category) {
      return `Showing ${filteredActions.length} ${category} action${
        filteredActions.length === 1 ? "" : "s"
      }`
    }

    if (search) {
      return `Showing ${filteredActions.length} action${
        filteredActions.length === 1 ? "" : "s"
      } matching "${search}"`
    }

    return `All Actions (${totalActions})`
  })()

  const resultDescription = (() => {
    if (category && search) {
      return `Browse ${category} actions matching "${search}".`
    }

    if (category) {
      return `Browse all actions in the ${category} category.`
    }

    if (search) {
      return `Showing results for "${search}".`
    }

    return "Browse every action currently available."
  })()

  return (
    <>
      <Section>
        <Container>
          <PageHeader
            title="Take Action"
            description="Discover practical sustainability actions you can start today. Every small step contributes to a healthier planet."
          />

          <ActionSearch initialValue={search} />
        </Container>
      </Section>

      <Section>
        <Container>
          <CategoryFilter
            categories={categories}
            activeCategory={category}
            search={search}
          />
        </Container>
      </Section>

      {!category && !search && (
        <ActionList
          title="Start Here"
          description="New to sustainable living? Begin with these simple actions."
          actions={featuredActions}
        />
      )}

      <ActionList
        title={resultTitle}
        description={resultDescription}
        actions={filteredActions}
      />
    </>
  )
}
