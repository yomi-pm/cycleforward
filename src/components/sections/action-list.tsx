import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

import type { Action } from "@/types/action"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { SectionHeader } from "@/components/shared/section-header"
import { ActionGrid } from "@/components/shared/action-grid"
import { Button } from "@/components/ui/button"

interface ActionListProps {
  title: string
  description?: string
  actions: Action[]
  viewAllHref?: string
  viewAllLabel?: string
}

export function ActionList({
  title,
  description,
  actions,
  viewAllHref,
  viewAllLabel = "View All Actions",
}: ActionListProps) {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            title={title}
            description={description}
            align="left"
            className="max-w-2xl"
          />

          {viewAllHref && (
            <Link
              href={viewAllHref}
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              {viewAllLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-12">
          <ActionGrid actions={actions} />
        </div>
      </Container>
    </Section>
  )
}
