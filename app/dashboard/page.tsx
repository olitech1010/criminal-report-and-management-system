"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, LineChart, PieChart } from "@/components/ui/charts"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { apiClient } from "@/lib/api-client"

export default function DashboardPage() {
  const [summaryStats, setSummaryStats] = useState({
    totalCases: "--",
    resolvedCases: "--",
    pendingCases: "--",
    resolutionRate: "--"
  })
  const [crimeTypeData, setCrimeTypeData] = useState([])
  const [monthlyReportsData, setMonthlyReportsData] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        // Fetch summary statistics
        const summaryResponse = await apiClient.getAnalytics('/analytics/summary')
        setSummaryStats(summaryResponse.data)
        
        // Fetch crime type distribution
        const crimeTypeResponse = await apiClient.getAnalytics('/analytics/crime-distribution')
        setCrimeTypeData(crimeTypeResponse.data)
        
        // Fetch monthly reports data
        const monthlyResponse = await apiClient.getAnalytics('/analytics/monthly-reports')
        setMonthlyReportsData(monthlyResponse.data)
        
        // Fetch recent activities
        const activitiesResponse = await apiClient.getActivities()
        setRecentActivities(activitiesResponse.data)
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err)
        setError("Failed to load dashboard data.")
        // Fallback to mock data if API fails
        setSummaryStats({
          totalCases: "1,234",
          resolvedCases: "987",
          pendingCases: "247",
          resolutionRate: "80%"
        })
        setCrimeTypeData([
          { name: "Theft", value: 400 },
          { name: "Assault", value: 300 },
          { name: "Burglary", value: 300 },
          { name: "Vandalism", value: 200 },
          { name: "Other", value: 278 },
        ])
        setMonthlyReportsData([
          { name: "Jan", value: 400 },
          { name: "Feb", value: 300 },
          { name: "Mar", value: 200 },
          { name: "Apr", value: 278 },
          { name: "May", value: 189 },
          { name: "Jun", value: 239 },
        ])
        setRecentActivities([
          { id: 1, type: "case_created", user: "Officer Johnson", timestamp: "2023-06-10T14:30:00Z", details: "Created case #12345" },
          { id: 2, type: "evidence_added", user: "Detective Smith", timestamp: "2023-06-10T13:15:00Z", details: "Added photo evidence to case #12340" },
          { id: 3, type: "case_updated", user: "Sergeant Davis", timestamp: "2023-06-10T11:45:00Z", details: "Updated status of case #12335 to 'Under Investigation'" },
          { id: 4, type: "report_filed", user: "Officer Wilson", timestamp: "2023-06-10T10:20:00Z", details: "Filed incident report #5678" },
          { id: 5, type: "case_closed", user: "Chief Roberts", timestamp: "2023-06-09T16:50:00Z", details: "Closed case #12330 - Suspect apprehended" },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{isLoading ? "Loading..." : summaryStats.totalCases}</div>
                <p className="text-xs text-muted-foreground">All reported cases</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{isLoading ? "Loading..." : summaryStats.resolvedCases}</div>
                <p className="text-xs text-muted-foreground">Successfully closed cases</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{isLoading ? "Loading..." : summaryStats.pendingCases}</div>
                <p className="text-xs text-muted-foreground">Active investigations</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{isLoading ? "Loading..." : summaryStats.resolutionRate}</div>
                <p className="text-xs text-muted-foreground">Case resolution efficiency</p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Monthly Reports</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                {isLoading ? (
                  <div className="h-[300px] flex items-center justify-center">Loading...</div>
                ) : error ? (
                  <div className="h-[300px] flex items-center justify-center text-red-500">{error}</div>
                ) : (
                  <BarChart data={monthlyReportsData} />
                )}
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Crime Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="h-[300px] flex items-center justify-center">Loading...</div>
                ) : error ? (
                  <div className="h-[300px] flex items-center justify-center text-red-500">{error}</div>
                ) : (
                  <PieChart data={crimeTypeData} />
                )}
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest actions and updates in the system
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="h-[300px] flex items-center justify-center">Loading...</div>
                ) : error ? (
                  <div className="h-[300px] flex items-center justify-center text-red-500">{error}</div>
                ) : (
                  <RecentActivity activities={recentActivities} />
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Analytics Content</CardTitle>
                <CardDescription>
                  Detailed analytics will be displayed here
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Analytics content will be displayed here
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Reports Content</CardTitle>
                <CardDescription>
                  Detailed reports will be displayed here
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Reports content will be displayed here
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
