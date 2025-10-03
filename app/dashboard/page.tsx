"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, FileText, AlertTriangle, CheckCircle, Plus, TrendingUp, TrendingDown, Clock } from "lucide-react"
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useState } from "react"
import { AddCriminalRecordModal } from "@/components/modals/add-criminal-record-modal"

export default function DashboardPage() {
  const [showAddModal, setShowAddModal] = useState(false)

  // Mock data for dashboard
  const summaryStats = [
    {
      title: "Total Criminal Records",
      value: "2,847",
      change: "+12%",
      trend: "up",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Cases",
      value: "156",
      change: "-5%",
      trend: "down",
      icon: AlertTriangle,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      title: "Closed Cases",
      value: "1,234",
      change: "+8%",
      trend: "up",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Active Officers",
      value: "89",
      change: "+2%",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const crimeTypeData = [
    { name: "Theft", value: 35, color: "#1e3a8a" },
    { name: "Fraud", value: 25, color: "#fbbf24" },
    { name: "Assault", value: 20, color: "#3b82f6" },
    { name: "Burglary", value: 15, color: "#1e40af" },
    { name: "Other", value: 5, color: "#60a5fa" },
  ]

  const monthlyReportsData = [
    { month: "Jan", reports: 45 },
    { month: "Feb", reports: 52 },
    { month: "Mar", reports: 48 },
    { month: "Apr", reports: 61 },
    { month: "May", reports: 55 },
    { month: "Jun", reports: 67 },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "New Report",
      description: "Armed robbery reported in Accra Central",
      time: "2 hours ago",
      status: "pending",
    },
    {
      id: 2,
      type: "Case Closed",
      description: "Fraud case #CR-2024-001 resolved",
      time: "4 hours ago",
      status: "completed",
    },
    {
      id: 3,
      type: "Officer Assigned",
      description: "Officer Kwame assigned to case #CR-2024-045",
      time: "6 hours ago",
      status: "in-progress",
    },
    {
      id: 4,
      type: "New Record",
      description: "Criminal record added for John Doe",
      time: "1 day ago",
      status: "completed",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Dashboard</h1>
            <p className="text-gray-600">Overview of criminal records and case management</p>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="bg-blue-900 hover:bg-blue-800 text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add New Criminal Record
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryStats.map((stat, index) => (
            <Card key={index} className="border-blue-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-900">{stat.value}</div>
                <div className="flex items-center text-sm">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-600" : "text-red-600"}>{stat.change}</span>
                  <span className="text-gray-500 ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Crime Types Donut Chart */}
          <Card className="border-blue-200">
            <CardHeader className="bg-blue-900 text-white rounded-t-lg">
              <CardTitle>Crime Distribution</CardTitle>
              <CardDescription className="text-blue-100">Breakdown of crime types</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={crimeTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {crimeTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-4 mt-4">
                {crimeTypeData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-600">
                      {item.name} ({item.value}%)
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Reports Bar Chart */}
          <Card className="border-blue-200">
            <CardHeader className="bg-blue-900 text-white rounded-t-lg">
              <CardTitle>Monthly Crime Reports</CardTitle>
              <CardDescription className="text-blue-100">Number of reports filed each month</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyReportsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="reports" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity Feed */}
        <Card className="border-blue-200">
          <CardHeader className="bg-blue-900 text-white rounded-t-lg">
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription className="text-blue-100">Latest updates and system activities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 border border-blue-200 rounded-lg">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Clock className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-blue-900">{activity.type}</h4>
                      <Badge className={getStatusColor(activity.status)}>{activity.status}</Badge>
                    </div>
                    <p className="text-gray-600 text-sm mt-1">{activity.description}</p>
                    <p className="text-gray-500 text-xs mt-2">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AddCriminalRecordModal open={showAddModal} onOpenChange={setShowAddModal} />
    </DashboardLayout>
  )
}
