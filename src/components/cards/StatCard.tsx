import { BaseCard } from "./BaseCard"

interface StatCardProps {
  value: string
  label: string
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <BaseCard className="text-center">
      <div className="text-5xl font-extrabold text-primary">{value}</div>

      <p className="mt-3 text-slate-600">{label}</p>
    </BaseCard>
  )
}
