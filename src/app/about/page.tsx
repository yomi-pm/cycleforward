import Link from "next/link"
import { ArrowRight, Globe2, HeartHandshake, Leaf, Users } from "lucide-react"

import { Container } from "@/components/layout/container"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"

const values = [
  {
    icon: Leaf,
    title: "Practical Action",
    description:
      "We believe small, consistent actions can create meaningful environmental change.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Real progress happens when individuals, businesses, and communities work together.",
  },
  {
    icon: Globe2,
    title: "Sustainability",
    description:
      "We promote solutions that benefit both people and the planet for generations to come.",
  },
  {
    icon: HeartHandshake,
    title: "Accessibility",
    description:
      "Everyone should have simple, practical ways to contribute to a cleaner environment.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About CycleForward"
        description="Helping people and communities take simple actions that create lasting environmental impact."
      />

      <Container>
        {/* Mission */}

        <section className="max-w-4xl py-16">
          <h2 className="text-3xl font-bold">Our Mission</h2>

          <p className="mt-6 leading-8 text-muted-foreground">
            CycleForward exists to make sustainable living easier, more
            practical, and more accessible. We connect people with simple
            actions, trusted resources, inspiring stories, and environmentally
            responsible businesses that make positive change possible every day.
          </p>
        </section>

        {/* Why */}

        <section className="max-w-4xl py-8">
          <h2 className="text-3xl font-bold">Why CycleForward?</h2>

          <p className="mt-6 leading-8 text-muted-foreground">
            Many people want to help the environment but don't know where to
            begin. Information is scattered, opportunities are difficult to
            discover, and taking the first step often feels overwhelming.
          </p>

          <p className="mt-6 leading-8 text-muted-foreground">
            CycleForward brings everything together in one place—practical
            actions, educational resources, community success stories, and
            businesses that support sustainable living.
          </p>
        </section>

        {/* Vision */}

        <section className="rounded-2xl bg-primary px-8 py-16 text-primary-foreground md:px-12">
          <h2 className="text-3xl font-bold">Our Vision</h2>

          <p className="mt-6 max-w-3xl leading-8 text-primary-foreground/90">
            We envision communities where sustainable choices are simple,
            accessible, and part of everyday life. By empowering individuals and
            supporting responsible businesses, we believe collective action can
            create cleaner cities and healthier communities.
          </p>
        </section>

        {/* Values */}

        <section className="py-20">
          <h2 className="text-3xl font-bold">What We Believe</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div key={value.title} className="rounded-xl border p-6">
                  <Icon className="size-8 text-primary" />

                  <h3 className="mt-5 text-xl font-semibold">{value.title}</h3>

                  <p className="mt-3 text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* CTA */}

        <section className="py-20 text-center">
          <h2 className="text-4xl font-bold">Every Action Moves Us Forward</h2>

          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Whether you're taking your first sustainable step or already making
            a difference, there's a place for you in the CycleForward community.
          </p>

          <Button className="mt-8" render={<Link href="/take-action" />}>
            Start Taking Action
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </section>
      </Container>
    </>
  )
}
