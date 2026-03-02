"use client"

import * as React from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { Info } from "lucide-react"

interface ComponentInsightProps {
  insight?: string
  loading: boolean
}

export function ComponentInsight({ insight, loading }: ComponentInsightProps) {
  if (loading) {
    return (
      <div className="space-y-2 mt-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
      </div>
    )
  }

  if (!insight) return null

  return (
    <div className="mt-2 flex gap-2 items-start text-xs text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-top-1 duration-500">
      <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-secondary" />
      <p>{insight}</p>
    </div>
  )
}
