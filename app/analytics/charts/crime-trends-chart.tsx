"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, LineChart, XAxis, YAxis, Tooltip, Legend, Line } from "recharts"

const data = [
  { name: "Jan", reported: 400, resolved: 240 },
  { name: "Feb", reported: 300, resolved: 139 },
  { name: "Mar", reported: 200, resolved: 980 },
  { name: "Apr", reported: 278, resolved: 390 },
  { name: "May", reported: 189, resolved: 480 },
  { name: "Jun", reported: 239, resolved: 380 },
  { name: "Jul", reported: 349, resolved: 430 },
  { name: "Aug", reported: 420, resolved: 300 },
  { name: "Sep", reported: 380, resolved: 250 },
  { name: "Oct", reported: 450, resolved: 320 },
  { name: "Nov", reported: 410, resolved: 280 },
  { name: "Dec", reported: 480, resolved: 350 },
]

export function CrimeTrendsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crime Trends Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="reported" stroke="#8884d8" activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="resolved" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
