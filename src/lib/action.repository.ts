import { featuredActions } from "../data/actions"

export const ActionRepository = {
  getFeatured() {
    return featuredActions.filter((action) => action.featured)
  },

  getAll() {
    return featuredActions
  },

  getBySlug(slug: string) {
    return featuredActions.find((action) => action.slug === slug)
  },

  getByCategory(category: string) {
    return featuredActions.filter((action) => action.category === category)
  },
}
