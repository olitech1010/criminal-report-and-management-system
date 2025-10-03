"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell, Legend } from "recharts"
import { apiClient } from "@/lib/api-client"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF"]

export function CrimeDistributionChart() {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCrimeDistribution = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await apiClient.getAnalytics('/analytics/crime-distribution')
        setData(response.data)
      } catch (err) {
        console.error("Failed to fetch crime distribution:", err)
        setError("Failed to load crime distribution data.")
        // Fallback to mock data if API fails
        setData([
          { name: "Theft", value: 400 },
          { name: "Assault", value: 300 },
          { name: "Burglary", value: 300 },
          { name: "Vandalism", value: 200 },
          { name: "Other", value: 278 },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchCrimeDistribution()
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Crime Type Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center">Loading...</div>
        ) : error ? (
          <div className="h-[300px] flex items-center justify-center text-red-500">{error}</div>
        ) : (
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
        )}
      </CardContent>
    </Card>
  )
}
