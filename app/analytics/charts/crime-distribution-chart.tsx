"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell, Legend } from "recharts"

const data = [
  { name: "Theft", value: 400 },
  { name: "Assault", value: 300 },
  { name: "Burglary", value: 300 },
  { name: "Vandalism", value: 200 },
  { name: "Other", value: 278 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF"]

export function CrimeDistributionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crime Type Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
