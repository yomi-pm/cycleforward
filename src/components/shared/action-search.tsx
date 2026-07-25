"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useDebounce } from "@/hooks/use-debounce"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"

interface ActionSearchProps {
  initialValue?: string
}

export function ActionSearch({ initialValue = "" }: ActionSearchProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [value, setValue] = useState(initialValue)
  const debouncedValue = useDebounce(value)
  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())

      if (value.trim()) {
        params.set("search", value.trim())
      } else {
        params.delete("search")
      }

      router.replace(`${pathname}?${params.toString()}`, {
        scroll: false,
      })
    }, 300)

    return () => clearTimeout(timeout)
  }, [value, pathname, router, searchParams])

  return (
    <div className="relative mx-auto mt-10 max-w-xl">
      <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

      <Input
        type="search"
        placeholder="Search actions..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-12 pl-11"
      />
    </div>
  )
}
