import { BookOpen, Leaf, Users } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { SectionHeader } from "@/components/shared/section-header"

const pillars = [
  {
    icon: BookOpen,
    title: "Learn",
    description:
      "Discover practical sustainability tips that fit naturally into your everyday life.",
  },
  {
    icon: Leaf,
    title: "Take Action",
    description:
      "Turn small daily habits into meaningful environmental impact with simple, achievable actions.",
  },
  {
    icon: Users,
    title: "Inspire Others",
    description:
      "Encourage friends, family, and your community by leading through everyday actions.",
  },
]

export function WhyCycleForward() {
  return (
    <Section className="bg-green-50/50">
      <Container>
        <SectionHeader
          title="Sustainability doesn't have to be complicated."
          description="CycleForward makes sustainable living approachable through practical actions, trusted guidance, and positive encouragement."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon

            return (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-slate-900">
                  {pillar.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
