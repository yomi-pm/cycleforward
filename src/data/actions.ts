import type { Action } from "@/types/action"

export const actions: Action[] = [
  {
    id: 1,
    slug: "carry-a-reusable-bottle",
    title: "Carry a Reusable Bottle",
    description:
      "Replace single-use plastic bottles with a reusable alternative every day.",
    difficulty: "Easy",
    time: "30 seconds",
    impact: 5,
    category: "recycling",
    featured: true,
    tags: ["plastic", "daily"],
  },

  {
    id: 2,
    slug: "separate-your-waste",
    title: "Separate Your Waste",
    description:
      "Create dedicated bins for recyclables and general waste at home.",
    difficulty: "Easy",
    time: "5 minutes",
    impact: 4,
    category: "recycling",
    featured: true,
    tags: ["waste"],
  },

  {
    id: 3,
    slug: "walk-short-distances",
    title: "Walk Short Distances",
    description: "Choose walking instead of driving whenever possible.",
    difficulty: "Easy",
    time: "Every day",
    impact: 4,
    category: "transport",
    featured: true,
    tags: ["health", "transport"],
  },
]
