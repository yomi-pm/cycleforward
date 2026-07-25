import { actions } from "@/data/actions"
import type { Action } from "@/types/action"

export const getAllActions = (): Action[] => actions

export const getFeaturedActions = (): Action[] =>
  actions.filter((action) => action.featured)

export const getActionBySlug = (slug: string): Action | undefined =>
  actions.find((action) => action.slug === slug)

export const getCategories = (): string[] =>
  [...new Set(actions.map((action) => action.category))].sort()

interface FilterOptions {
  category?: string
  search?: string
}

export const getFilteredActions = ({
  category,
  search,
}: FilterOptions): Action[] => {
  const searchTerm = search?.trim().toLowerCase()

  return actions.filter((action) => {
    const matchesCategory =
      !category || category === "all" || action.category === category

    const matchesSearch =
      !searchTerm ||
      action.title.toLowerCase().includes(searchTerm) ||
      action.description.toLowerCase().includes(searchTerm) ||
      action.tags?.some((tag) => tag.toLowerCase().includes(searchTerm))

    return matchesCategory && matchesSearch
  })
}

export const getRelatedActions = (currentAction: Action, limit = 3): Action[] =>
  actions
    .filter(
      (action) =>
        action.id !== currentAction.id &&
        action.category === currentAction.category
    )
    .slice(0, limit)
