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

export default function DeliveryDashboard() {
  return (
    <div className="min-h-[400px] p-8">
      {/* Header and Filters */}
      <div className="flex flex-col gap-4 mb-6">
        <h1 className="text-2xl font-bold">Delivery</h1>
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
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, i) => (
          <Card key={metric.title} className="relative">
            <CardHeader className="pb-2 flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  {metric.title}
                  <span className="ml-1 text-xs text-muted-foreground">i</span>
                </CardTitle>
                <CardDescription className="text-lg font-bold">{metric.value} <span className="text-xs font-normal text-muted-foreground">{metric.average}</span></CardDescription>
              </div>
              <div className={cn("text-2xl", metric.color === "primary" ? "text-primary" : "text-orange-500")}> {metric.icon} </div>
            </CardHeader>
            <CardContent>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metric.data.map((v, idx) => ({ week: weeks[idx], value: v }))}>
                    <XAxis dataKey="week" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
} 