"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, AreaChart, XAxis, YAxis, Tooltip, Area } from "recharts"

const data = [
  { name: "Q1", budget: 4000, expenses: 2400 },
  { name: "Q2", budget: 3000, expenses: 1398 },
  { name: "Q3", budget: 2000, expenses: 9800 },
  { name: "Q4", budget: 2780, expenses: 3908 },
]

export function OperationalEfficiencyChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Operational Efficiency (Budget vs. Expenses)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="budget" stroke="#8884d8" fill="#8884d8" />
              <Area type="monotone" dataKey="expenses" stroke="#82ca9d" fill="#82ca9d" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
