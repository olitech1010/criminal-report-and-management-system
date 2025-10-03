"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"
import { apiClient } from "@/lib/api-client"

export function RegionalPerformanceChart() {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRegionalPerformance = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await apiClient.getAnalytics('/analytics/regional-performance')
        setData(response.data)
      } catch (err) {
        console.error("Failed to fetch regional performance:", err)
        setError("Failed to load regional performance data.")
        // Fallback to mock data if API fails
        setData([
          { name: "North", resolved: 4000, pending: 2400 },
          { name: "South", resolved: 3000, pending: 1398 },
          { name: "East", resolved: 2000, pending: 9800 },
          { name: "West", resolved: 2780, pending: 3908 },
          { name: "Central", resolved: 1890, pending: 4800 },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchRegionalPerformance()
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Regional Performance</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center">Loading...</div>
        ) : error ? (
          <div className="h-[300px] flex items-center justify-center text-red-500">{error}</div>
        ) : (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="resolved" fill="#82ca9d" />
                <Bar dataKey="pending" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
