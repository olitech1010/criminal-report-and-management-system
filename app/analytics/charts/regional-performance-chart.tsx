"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip, Legend, Bar } from "recharts"

const data = [
  { name: "Accra", cases: 1200, resolved: 900 },
  { name: "Kumasi", cases: 800, resolved: 650 },
  { name: "Tamale", cases: 500, resolved: 400 },
  { name: "Takoradi", cases: 700, resolved: 550 },
  { name: "Cape Coast", cases: 400, resolved: 320 },
]

export function RegionalPerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Regional Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="cases" fill="#8884d8" />
              <Bar dataKey="resolved" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
