"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { cn } from "@/lib/utils"

const metrics = [
  {
    title: "Cycle Time",
    value: "2d, 2h",
    average: "Average",
    data: [16, 24, 20, 32, 28, 36, 30],
    color: "primary",
    icon: "👍",
  },
  {
    title: "Coding Time",
    value: "16h, 40m",
    average: "Average",
    data: [8, 12, 10, 16, 14, 18, 16],
    color: "primary",
    icon: "👍",
  },
  {
    title: "Pickup Time",
    value: "10h, 17m",
    average: "Average",
    data: [4, 8, 6, 12, 10, 14, 12],
    color: "primary",
    icon: "👍",
  },
  {
    title: "Review Time",
    value: "13h, 19m",
    average: "Average",
    data: [6, 10, 8, 14, 12, 16, 14],
    color: "orange",
    icon: "⏱️",
  },
  {
    title: "Deploy Time",
    value: "9h, 20m",
    average: "Average",
    data: [2, 6, 4, 10, 8, 12, 10],
    color: "orange",
    icon: "⏱️",
  },
]

const weeks = ["Week 29", "Week 32", "Week 33", "Week 34", "Week 35", "Week 36", "Week 38"]

export default function QualityDashboard () {
  return (
    <div className="min-h-full p-8">
      {/* Header and Filters */}
      <div className="flex flex-col gap-4 mb-6">
        <h1 className="text-2xl font-bold">Quality Matrices</h1>
        <div className="flex flex-wrap gap-2 items-center">
          <Input type="date" defaultValue="2023-07-22" className="w-36" />
          <Input type="date" defaultValue="2023-09-22" className="w-36" />
          <Button variant="outline">Default</Button>
          <span className="text-muted-foreground">Filter by:</span>
          <Button variant="secondary" size="sm">People</Button>
          <Button variant="ghost" size="sm" disabled>Repository</Button>
          <Button variant="ghost" size="sm" disabled>Label</Button>
          <Button variant="ghost" size="sm" disabled>Service</Button>
          <Button variant="outline" size="sm" className="rounded-full">ALL</Button>
          <Button variant="outline" size="sm">All Teams</Button>
          <Button variant="outline" size="sm">All Members</Button>
        </div>
      </div>
    </div>
  )
} 