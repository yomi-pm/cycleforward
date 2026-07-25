import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <Section className="overflow-hidden">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Content */}
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
              🌍 Sustainability made simple
            </span>

            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900 md:text-6xl lg:text-7xl">
              Small actions.
              <br />
              Lasting impact.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Discover practical ways to reduce waste, protect the environment,
              and build sustainable habits—one simple action at a time.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/take-action"
                className={cn(buttonVariants({ size: "lg" }))}
              >
                Start Your Journey
              </Link>

              <Link
                href="/learn"
                className={cn(
                  buttonVariants({
                    variant: "ghost",
                    size: "lg",
                  })
                )}
              >
                Explore Ideas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Join thousands of people making sustainability part of everyday
              life.
            </p>
          </div>

          {/* Illustration */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-green-100 via-emerald-50 to-sky-100 shadow-xl" />

            <div className="absolute -bottom-6 -left-6 max-w-xs rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
              <p className="text-sm text-slate-500">Today's Action</p>

              <h3 className="mt-2 font-semibold text-slate-900">
                Carry a reusable bottle
              </h3>

              <p className="mt-1 text-sm text-green-600">
                Less than 30 seconds • High impact
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
