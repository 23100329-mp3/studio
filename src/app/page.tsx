"use client"

import * as React from "react"
import { BudgetForm } from "@/components/pc-planner/BudgetForm"
import { BuildDisplay } from "@/components/pc-planner/BuildDisplay"
import { calculateBudget, determineTier } from "@/lib/pc-build-logic"
import { Cpu, Layers, TrendingUp, Info } from "lucide-react"

export default function PixelPerksApp() {
  const [salary, setSalary] = React.useState<number>(30000)
  const [allocation, setAllocation] = React.useState<number>(40)

  const budget = calculateBudget(salary, allocation)
  const tier = determineTier(budget)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-white border-b border-muted py-6 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="bg-primary p-2 rounded-xl text-white shadow-lg shadow-primary/20 transition-transform group-hover:rotate-12">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-primary">PIXEL<span className="text-secondary">PERKS</span></h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">PC Planner v1.0</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Guides</a>
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#" className="hover:text-primary transition-colors">Builds</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <section className="mb-12 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
              Build your <span className="text-primary italic">Dream PC</span> <br className="hidden md:block" />
              without breaking the bank.
            </h2>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Smart budget planning for Filipino programmers and gamers. Enter your salary, adjust your savings, 
              and let our AI suggest the best components for your unique needs.
            </p>
          </section>

          {/* Core App Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Planning Column */}
            <div className="lg:col-span-4 space-y-6 sticky lg:top-28">
              <BudgetForm 
                salary={salary} 
                onSalaryChange={setSalary} 
                allocation={allocation} 
                onAllocationChange={setAllocation} 
              />
              
              <div className="p-6 rounded-2xl bg-secondary/5 border border-secondary/20 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg">Budget Summary</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-sm text-muted-foreground">Total Budget</span>
                    <span className="text-2xl font-black text-primary leading-none">₱{budget.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-secondary transition-all duration-500 ease-out" 
                      style={{ width: `${Math.min(allocation, 100)}%` }} 
                    />
                  </div>
                  <div className="flex gap-2 items-start text-xs text-muted-foreground bg-white/50 p-3 rounded-lg border border-muted/50">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>Financial experts recommend allocating no more than 40-50% of a single month's salary for non-essential tech upgrades if you're buying outright.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Results Column */}
            <div className="lg:col-span-8">
              <BuildDisplay tier={tier} budget={budget} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-20 border-t border-muted pt-12 text-center">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="bg-primary/5 p-4 rounded-full">
              <Cpu className="w-10 h-10 text-primary animate-pulse" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">
              Made for the Filipino Tech Community &copy; {new Date().getFullYear()} PixelPerks.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}