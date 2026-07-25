import { ActionCard } from "@/components/cards/action-card"
import type { Action } from "@/types/action"

interface ActionGridProps {
  actions: Action[]
}

export function ActionGrid({ actions }: ActionGridProps) {
  if (actions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
        <h3 className="text-lg font-semibold text-slate-900">
          No actions found
        </h3>

        <p className="mt-2 text-slate-600">
          We're adding more practical sustainability actions regularly.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {actions.map((action) => (
        <ActionCard key={action.id} action={action} />
      ))}
    </div>
  )
}
