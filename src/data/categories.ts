import type { LucideIcon } from "lucide-react"
import {
  Recycle,
  Car,
  Home,
  ShoppingBag,
  Leaf,
  Users,
  Utensils,
} from "lucide-react"

export interface Category {
  slug: string
  name: string
  description: string
  icon: LucideIcon
}

export const categories: Category[] = [
  {
    slug: "recycling",
    name: "Recycling",
    description: "Reduce waste and recycle more.",
    icon: Recycle,
  },
  {
    slug: "transport",
    name: "Transport",
    description: "Travel with a smaller footprint.",
    icon: Car,
  },
  {
    slug: "home",
    name: "Home",
    description: "Live more sustainably at home.",
    icon: Home,
  },
  {
    slug: "food",
    name: "Food",
    description: "Eat with the planet in mind.",
    icon: Utensils,
  },
  {
    slug: "shopping",
    name: "Shopping",
    description: "Make smarter purchasing choices.",
    icon: ShoppingBag,
  },
  {
    slug: "energy",
    name: "Energy",
    description: "Reduce energy consumption.",
    icon: Leaf,
  },
  {
    slug: "community",
    name: "Community",
    description: "Create change together.",
    icon: Users,
  },
]
