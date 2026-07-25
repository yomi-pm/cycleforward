export interface Action {
  id: number
  slug: string

  title: string
  description: string

  category: string

  difficulty: "Easy" | "Medium" | "Hard"

  time: string

  impact: number

  whyItMatters: string

  steps: string[]

  featured: boolean

  image?: string

  tags?: string[]
  materials?: string[]
  steps?: string[]
  tips?: string[]
  time: string
  difficulty: string
  impact: string
}
