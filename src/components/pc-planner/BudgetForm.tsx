"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { PhilippinePeso, Wallet, TrendingUp } from "lucide-react"

interface BudgetFormProps {
  salary: number
  onSalaryChange: (val: number) => void
  allocation: number
  onAllocationChange: (val: number) => void
}

export function BudgetForm({ salary, onSalaryChange, allocation, onAllocationChange }: BudgetFormProps) {
  const handleSalaryInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value.replace(/,/g, "")) || 0
    onSalaryChange(val)
  }

  return (
    <Card className="shadow-lg border-none bg-white">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <Wallet className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Financial Planning</CardTitle>
        </div>
        <CardDescription>
          Enter your monthly income and decide how much you want to invest in your setup.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-3">
          <Label htmlFor="salary" className="text-muted-foreground flex items-center gap-2">
            <PhilippinePeso className="w-4 h-4" />
            Monthly Salary (PHP)
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₱</span>
            <Input
              id="salary"
              type="text"
              value={salary === 0 ? "" : salary.toLocaleString()}
              onChange={handleSalaryInput}
              placeholder="e.g. 30,000"
              className="pl-8 text-lg font-semibold border-muted hover:border-primary focus:border-primary transition-colors"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <Label className="text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Budget Allocation
            </Label>
            <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">
              {allocation}%
            </span>
          </div>
          <Slider
            value={[allocation]}
            onValueChange={(vals) => onAllocationChange(vals[0])}
            min={10}
            max={100}
            step={5}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground px-1">
            <span>Conservative (30%)</span>
            <span>Balanced (40%)</span>
            <span>Aggressive (50%+)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}