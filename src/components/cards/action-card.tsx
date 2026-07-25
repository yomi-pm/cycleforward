import Link from "next/link"
import { ArrowRight, Clock, Leaf } from "lucide-react"

import { BaseCard } from "./base-card"
import type { Action } from "@/types/action"

interface ActionCardProps {
  action: Action
}

export function ActionCard({ action }: ActionCardProps) {
  return (
    <Link href={`/take-action/${action.slug}`} className="group block h-full">
      <BaseCard className="flex h-full flex-col transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
        {/* Top */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            {action.difficulty}
          </span>

          <div className="flex gap-1">
            {Array.from({ length: action.impact }).map((_, index) => (
              <Leaf
                key={index}
                className="h-4 w-4 fill-green-500 text-green-500"
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="mt-6 flex-1">
          <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-green-700">
            {action.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-slate-600">
            {action.description}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock className="h-4 w-4" />
            <span>{action.time}</span>
          </div>

          <span className="flex items-center text-sm font-medium text-green-700 transition-transform group-hover:translate-x-1">
            Learn More
            <ArrowRight className="ml-1 h-4 w-4" />
          </span>
        </div>
      </BaseCard>
    </Link>
  )
}
