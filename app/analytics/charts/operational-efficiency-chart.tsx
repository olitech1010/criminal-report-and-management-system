"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from "recharts"
import { apiClient } from "@/lib/api-client"

export function OperationalEfficiencyChart() {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchOperationalEfficiency = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await apiClient.getAnalytics('/analytics/operational-efficiency')
        setData(response.data)
      } catch (err) {
        console.error("Failed to fetch operational efficiency:", err)
        setError("Failed to load operational efficiency data.")
        // Fallback to mock data if API fails
        setData([
          { subject: "Response Time", A: 120, B: 110, fullMark: 150 },
          { subject: "Case Resolution", A: 98, B: 130, fullMark: 150 },
          { subject: "Documentation", A: 86, B: 130, fullMark: 150 },
          { subject: "Citizen Feedback", A: 99, B: 100, fullMark: 150 },
          { subject: "Resource Usage", A: 85, B: 90, fullMark: 150 },
          { subject: "Compliance", A: 65, B: 85, fullMark: 150 },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchOperationalEfficiency()
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Operational Efficiency</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center">Loading...</div>
        ) : error ? (
          <div className="h-[300px] flex items-center justify-center text-red-500">{error}</div>
        ) : (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis />
                <Radar name="Current Period" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Radar name="Previous Period" dataKey="B" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
