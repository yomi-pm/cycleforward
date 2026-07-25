import { highlights } from "@/data/highlights"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { SectionHeader } from "@/components/shared/section-header"

export function PlatformHighlights() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <SectionHeader
          title="Everything you need to take action"
          description="CycleForward gives you practical tools, trusted resources, and simple actions that make sustainable living easier every day."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.label}
                className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <Icon className="h-7 w-7" />
                </div>

                <p className="mt-6 text-4xl font-bold text-slate-900">
                  {item.value}
                </p>

                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {item.label}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
