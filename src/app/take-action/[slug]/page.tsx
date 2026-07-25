import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Clock3, BarChart3, Leaf } from "lucide-react"

import { getActionBySlug, getRelatedActions } from "@/lib/actions"

import { Container } from "@/components/layout/container"
import { PageHeader } from "@/components/shared/page-header"
import { ActionGrid } from "@/components/shared/action-grid"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ActionDetailPage({ params }: PageProps) {
  const { slug } = await params

  const action = getActionBySlug(slug)

  if (!action) {
    notFound()
  }

  const relatedActions = getRelatedActions(action.slug)

  return (
    <>
      <PageHeader title={action.title} description={action.description} />

      <Container>
        <div className="py-12">
          <Link
            href="/take-action"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all actions
          </Link>

          {/* Stats */}

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard
              icon={<Clock3 className="size-5" />}
              label="Time"
              value={action.time}
            />

            <InfoCard
              icon={<BarChart3 className="size-5" />}
              label="Difficulty"
              value={action.difficulty}
            />

            <InfoCard
              icon={<Leaf className="size-5" />}
              label="Impact"
              value={action.impact}
            />
          </div>

          {/* Description */}

          <section className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-semibold">Overview</h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              {action.description}
            </p>
          </section>

          {/* Materials */}

          {action.materials?.length ? (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">What you'll need</h2>

              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                {action.materials.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Steps */}

          {action.steps?.length ? (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Steps</h2>

              <ol className="mt-4 list-decimal space-y-4 pl-5">
                {action.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          ) : null}

          {/* Tips */}

          {action.tips?.length ? (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Tips</h2>

              <ul className="mt-4 list-disc space-y-2 pl-5">
                {action.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Related */}

          {relatedActions.length > 0 && (
            <section className="mt-20">
              <h2 className="text-3xl font-bold">Related Actions</h2>

              <div className="mt-8">
                <ActionGrid actions={relatedActions} />
              </div>
            </section>
          )}
        </div>
      </Container>
    </>
  )
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border p-6">
      <div className="mb-3 text-primary">{icon}</div>

      <p className="text-sm text-muted-foreground">{label}</p>

      <p className="mt-1 font-semibold">{value}</p>
    </div>
  )
}
