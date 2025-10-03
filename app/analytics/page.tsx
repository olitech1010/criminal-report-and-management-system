import { Suspense, lazy } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, Users, BarChart, Clock } from "lucide-react"

// Dynamically import chart components
const CrimeTrendsChart = lazy(() =>
  import("./charts/crime-trends-chart").then((module) => ({ default: module.CrimeTrendsChart })),
)
const CrimeDistributionChart = lazy(() =>
  import("./charts/crime-distribution-chart").then((module) => ({ default: module.CrimeDistributionChart })),
)
const RegionalPerformanceChart = lazy(() =>
  import("./charts/regional-performance-chart").then((module) => ({ default: module.RegionalPerformanceChart })),
)
const OperationalEfficiencyChart = lazy(() =>
  import("./charts/operational-efficiency-chart").then((module) => ({ default: module.OperationalEfficiencyChart })),
)

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <h1 className="text-3xl font-bold">Analytics Dashboard</h1>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="crime-analysis">Crime Analysis</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved Cases</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">987</div>
              <p className="text-xs text-muted-foreground">+18.5% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Response Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15 min</div>
              <p className="text-xs text-muted-foreground">-5% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">75%</div>
              <p className="text-xs text-muted-foreground">+2.1% from last quarter</p>
            </CardContent>
          </Card>
          <div className="col-span-full grid gap-6 lg:grid-cols-2">
            <Suspense fallback={<div>Loading Crime Trends Chart...</div>}>
              <CrimeTrendsChart />
            </Suspense>
            <Suspense fallback={<div>Loading Crime Distribution Chart...</div>}>
              <CrimeDistributionChart />
            </Suspense>
          </div>
        </TabsContent>

        <TabsContent value="crime-analysis" className="mt-6 grid gap-6 lg:grid-cols-2">
          <Suspense fallback={<div>Loading Crime Distribution Chart...</div>}>
            <CrimeDistributionChart />
          </Suspense>
          <Suspense fallback={<div>Loading Regional Performance Chart...</div>}>
            <RegionalPerformanceChart />
          </Suspense>
          <Card className="col-span-full">
            <CardHeader>
              <CardTitle>Detailed Crime Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Further analysis of specific crime categories and their trends.
              </p>
              {/* Placeholder for more detailed crime breakdown chart/table */}
              <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                Detailed Crime Breakdown Chart/Table Here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Officer Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Individual officer performance metrics and case resolution rates.
              </p>
              {/* Placeholder for officer performance chart/table */}
              <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                Officer Performance Chart/Table Here
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Department Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Comparison of performance across different departments.</p>
              {/* Placeholder for department performance chart/table */}
              <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                Department Performance Chart/Table Here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="operations" className="mt-6 grid gap-6 lg:grid-cols-2">
          <Suspense fallback={<div>Loading Operational Efficiency Chart...</div>}>
            <OperationalEfficiencyChart />
          </Suspense>
          <Card>
            <CardHeader>
              <CardTitle>Resource Allocation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Analysis of resource deployment and utilization.</p>
              {/* Placeholder for resource allocation chart/table */}
              <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                Resource Allocation Chart/Table Here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
