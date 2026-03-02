"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type PCBuild, type PCTier, BUILDS } from "@/lib/pc-build-logic"
import { ComponentInsight } from "./ComponentInsight"
import { getPCComponentBatchInsights } from "@/ai/flows/pc-component-insight"
import { Cpu, Monitor, Zap, HardDrive, Layout, Database, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface BuildDisplayProps {
  tier: PCTier
  budget: number
}

const ICON_MAP: Record<string, any> = {
  CPU: Cpu,
  GPU: Monitor,
  RAM: Database,
  Storage: HardDrive,
  Motherboard: Layout,
  PSU: Zap,
}

export function BuildDisplay({ tier, budget }: BuildDisplayProps) {
  const [insights, setInsights] = React.useState<Record<string, string>>({})
  const [loading, setLoading] = React.useState(false)

  const build = tier !== "Under Budget" ? BUILDS[tier] : null

  React.useEffect(() => {
    if (!build) return

    let active = true
    const fetchAllInsights = async () => {
      setLoading(true)
      try {
        const result = await getPCComponentBatchInsights({ 
          components: build.components.map(c => ({ name: c.name, type: c.type })) 
        })
        if (active) setInsights(result.insights)
      } catch (error) {
        // Silently handle error for UX, ComponentInsight handles empty states
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchAllInsights()
    return () => { active = false }
  }, [tier, build])

  if (tier === "Under Budget" || !build) {
    return (
      <Card className="shadow-lg border-2 border-dashed border-muted bg-white flex flex-col items-center justify-center p-12 text-center h-full">
        <div className="bg-muted rounded-full p-4 mb-4">
          <Zap className="w-8 h-8 text-muted-foreground" />
        </div>
        <CardTitle className="text-muted-foreground">Budget Too Low</CardTitle>
        <CardDescription className="max-w-xs mt-2">
          Your current budget of ₱{budget.toLocaleString()} is below our entry-level starting point. 
          Consider increasing your allocation or monthly savings goal.
        </CardDescription>
      </Card>
    )
  }

  const tierColor = {
    "Entry-Level": "bg-blue-100 text-blue-700 border-blue-200",
    "Mid-Range": "bg-teal-100 text-teal-700 border-teal-200",
    "High-End": "bg-purple-100 text-purple-700 border-purple-200",
  }[tier]

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
      <Card className="shadow-xl border-none bg-white overflow-hidden">
        <div className={cn("h-2 w-full", {
          "bg-blue-400": tier === "Entry-Level",
          "bg-secondary": tier === "Mid-Range",
          "bg-purple-400": tier === "High-End",
        })} />
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <Badge variant="outline" className={cn("mb-2 font-bold uppercase tracking-wider", tierColor)}>
                {tier} Build
              </Badge>
              <CardTitle className="text-3xl font-bold flex items-center gap-2">
                Dream Machine
                <Sparkles className="w-5 h-5 text-secondary" />
              </CardTitle>
              <CardDescription className="text-base">
                {build.description}
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground uppercase tracking-tighter">Est. Price</div>
              <div className="text-2xl font-black text-primary">₱{build.estimatedCost.toLocaleString()}</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {build.components.map((comp, idx) => {
              const Icon = ICON_MAP[comp.type] || Cpu
              return (
                <div key={idx} className="p-4 rounded-xl bg-background/50 border border-muted hover:border-secondary transition-all group">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-primary group-hover:text-secondary transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-muted-foreground uppercase">{comp.type}</div>
                      <div className="text-sm font-semibold">{comp.name}</div>
                    </div>
                  </div>
                  <ComponentInsight 
                    insight={insights[comp.name]} 
                    loading={loading} 
                  />
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
