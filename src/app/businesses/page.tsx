import Link from "next/link"
import {
  Leaf,
  Users,
  Award,
  Store,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"

const benefits = [
  {
    icon: Leaf,
    title: "Show Your Sustainability Commitment",
    description:
      "Demonstrate your environmental efforts and build trust with conscious customers.",
  },
  {
    icon: Users,
    title: "Reach New Customers",
    description:
      "Be discovered by people actively looking for environmentally responsible businesses.",
  },
  {
    icon: Award,
    title: "Build Your Brand",
    description:
      "Highlight initiatives that set your business apart in your community.",
  },
]

const categories = [
  "Recycling Companies",
  "Eco-Friendly Stores",
  "Refill Stations",
  "Waste Collectors",
  "Repair Services",
  "Green Restaurants",
]

export default function BusinessesPage() {
  return (
    <>
      <PageHeader
        title="Businesses"
        description="Discover and support businesses making sustainability part of everyday life."
      />

      <Container>
        {/* Why Join */}

        <section className="py-16">
          <div className="rounded-2xl border bg-card p-10">
            <Store className="size-10 text-primary" />

            <h2 className="mt-6 text-4xl font-bold">
              Help build a greener local economy.
            </h2>

            <p className="mt-6 max-w-3xl leading-8 text-muted-foreground">
              CycleForward connects individuals with businesses that are taking
              practical steps toward sustainability. Whether you recycle, reduce
              waste, repair products, or offer eco-friendly services, we want to
              help people find you.
            </p>
          </div>
        </section>

        {/* Benefits */}

        <section className="py-8">
          <h2 className="text-3xl font-bold">Why Join CycleForward?</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon

              return (
                <div key={benefit.title} className="rounded-xl border p-6">
                  <Icon className="size-8 text-primary" />

                  <h3 className="mt-5 text-xl font-semibold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Categories */}

        <section className="py-16">
          <h2 className="text-3xl font-bold">Businesses We Support</h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category}
                className="rounded-xl border p-5 transition hover:border-primary"
              >
                {category}
              </div>
            ))}
          </div>
        </section>

        {/* Process */}

        <section className="py-16">
          <h2 className="text-3xl font-bold">How It Works</h2>

          <div className="mt-8 space-y-5">
            {[
              "Apply to be listed",
              "Share your sustainability initiatives",
              "We'll review your submission",
              "Your business becomes discoverable on CycleForward",
            ].map((step) => (
              <div key={step} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 size-5 text-primary" />

                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}

        <section className="py-20 text-center">
          <h2 className="text-4xl font-bold">Ready to Join?</h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We're preparing our business directory. Join the waitlist and be
            among the first sustainable businesses featured.
          </p>

          <Button className="mt-8" render={<Link href="/contact" />}>
            Join the Waitlist
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </section>
      </Container>
    </>
  )
}
