"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CrimeTrendsChart } from "./charts/crime-trends-chart"
import { CrimeDistributionChart } from "./charts/crime-distribution-chart"
import { RegionalPerformanceChart } from "./charts/regional-performance-chart"
import { OperationalEfficiencyChart } from "./charts/operational-efficiency-chart"
import { apiClient } from "@/lib/api-client"

export default function AnalyticsPage() {
  const [stats, setStats] = useState({
    totalCases: "--",
    resolvedCases: "--",
    pendingCases: "--",
    resolutionRate: "--"
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSummaryStats = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await apiClient.getAnalytics('/analytics/summary')
        setStats(response.data)
      } catch (err) {
        console.error("Failed to fetch summary statistics:", err)
        setError("Failed to load summary statistics.")
        // Fallback to mock data if API fails
        setStats({
          totalCases: "1,234",
          resolvedCases: "987",
          pendingCases: "247",
          resolutionRate: "80%"
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchSummaryStats()
  }, [])

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Analytics Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? "Loading..." : stats.totalCases}</div>
            <p className="text-xs text-muted-foreground">All reported cases</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? "Loading..." : stats.resolvedCases}</div>
            <p className="text-xs text-muted-foreground">Successfully closed cases</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? "Loading..." : stats.pendingCases}</div>
            <p className="text-xs text-muted-foreground">Active investigations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? "Loading..." : stats.resolutionRate}</div>
            <p className="text-xs text-muted-foreground">Case resolution efficiency</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="trends">
        <TabsList className="mb-4">
          <TabsTrigger value="trends">Crime Trends</TabsTrigger>
          <TabsTrigger value="distribution">Crime Distribution</TabsTrigger>
          <TabsTrigger value="regional">Regional Performance</TabsTrigger>
          <TabsTrigger value="efficiency">Operational Efficiency</TabsTrigger>
        </TabsList>
        <TabsContent value="trends">
          <CrimeTrendsChart />
        </TabsContent>
        <TabsContent value="distribution">
          <CrimeDistributionChart />
        </TabsContent>
        <TabsContent value="regional">
          <RegionalPerformanceChart />
        </TabsContent>
        <TabsContent value="efficiency">
          <OperationalEfficiencyChart />
        </TabsContent>
      </Tabs>
    </div>
  )
}
