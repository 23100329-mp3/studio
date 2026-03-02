"use client"

import * as React from "react"
import { getPCComponentInsight, type PCComponentInsightOutput } from "@/ai/flows/pc-component-insight"
import { Skeleton } from "@/components/ui/skeleton"
import { Info } from "lucide-react"

interface ComponentInsightProps {
  name: string
  type: string
}

export function ComponentInsight({ name, type }: ComponentInsightProps) {
  const [insight, setInsight] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    let active = true
    const fetchInsight = async () => {
      setLoading(true)
      try {
        const result = await getPCComponentInsight({ componentName: name, componentType: type })
        if (active) setInsight(result.explanation)
      } catch (error) {
        console.error("Failed to fetch insight", error)
        if (active) setInsight("Unable to generate insight at this time.")
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchInsight()
    return () => { active = false }
  }, [name, type])

  if (loading) {
    return (
      <div className="space-y-2 mt-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
      </div>
    )
  }

  return (
    <div className="mt-2 flex gap-2 items-start text-xs text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-top-1 duration-500">
      <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-secondary" />
      <p>{insight}</p>
    </div>
  )
}