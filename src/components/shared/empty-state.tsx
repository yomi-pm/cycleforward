interface EmptyStateProps {
  title: string
  description: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed py-16 text-center">
      <h3 className="text-xl font-semibold">{title}</h3>

      <p className="mt-2 text-muted-foreground">{description}</p>
    </div>
  )
}
