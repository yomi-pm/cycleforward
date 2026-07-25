export interface Action {
  id: number

  slug: string

  title: string

  description: string

  difficulty: "Easy" | "Medium" | "Hard"

  time: string

  impact: number

  category: string

  featured: boolean

  image?: string

  tags?: string[]
}
