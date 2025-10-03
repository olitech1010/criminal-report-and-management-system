"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { apiClient } from "@/lib/api-client"
import {
  Search,
  Filter,
  Bell,
  AlertTriangle,
  FileText,
  Users,
  Shield,
  Clock,
  CheckCircle,
  Trash2,
  Eye,
  EyeOff,
} from "lucide-react"

export default function NotificationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [notifications, setNotifications] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchNotifications = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const filters: Record<string, string> = {
          page: currentPage.toString(),
        }
        
        if (searchTerm) {
          filters.search = searchTerm
        }
        
        if (typeFilter !== "all") {
          filters.type = typeFilter
        }
        
        if (statusFilter !== "all") {
          filters.status = statusFilter
        }
        
        const response = await apiClient.getNotifications(filters)
        setNotifications(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      } catch (err) {
        console.error("Failed to fetch notifications:", err)
        setError("Failed to load notifications.")
        // Fallback to mock data if API fails
        setNotifications([
          {
            id: "1",
            title: "Emergency Case Assignment",
            message:
              "Armed robbery case RPT001 has been assigned to you. Immediate attention required at Accra Central Market.",
            type: "urgent",
            priority: "urgent",
            timestamp: "2024-01-20T10:30:00Z",
            read: false,
            sender: "Chief Inspector Mensah",
            senderRole: "Chief Inspector",
            relatedId: "RPT001",
          },
          {
            id: "2",
            title: "Case Status Update",
            message: "Domestic violence case RPT002 has been updated with new evidence. Witness statements have been added.",
            type: "case_updated",
            priority: "high",
            timestamp: "2024-01-20T09:15:00Z",
            read: false,
            sender: "Officer Grace Osei",
            senderRole: "Constable",
            relatedId: "RPT002",
          },
          // Add more mock notifications if needed
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchNotifications()
  }, [searchTerm, typeFilter, statusFilter, currentPage])

  const markAsRead = async (id: string) => {
    try {
      await apiClient.markNotificationAsRead(id)
      // Update the local state to reflect the change
      setNotifications(prevNotifications =>
        prevNotifications.map(notification =>
          notification.id === id ? { ...notification, read: true } : notification
        )
      )
    } catch (err) {
      console.error("Failed to mark notification as read:", err)
    }
  }

  const deleteNotification = async (id: string) => {
    try {
      await apiClient.deleteNotification(id)
      // Remove the notification from the local state
      setNotifications(prevNotifications =>
        prevNotifications.filter(notification => notification.id !== id)
      )
    } catch (err) {
      console.error("Failed to delete notification:", err)
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      case "case_assigned":
        return <Users className="h-5 w-5 text-blue-600" />
      case "case_updated":
        return <FileText className="h-5 w-5 text-orange-600" />
      case "new_report":
        return <Shield className="h-5 w-5 text-green-600" />
      case "evidence":
        return <FileText className="h-5 w-5 text-purple-600" />
      case "system":
        return <Bell className="h-5 w-5 text-gray-600" />
      default:
        return <Bell className="h-5 w-5 text-gray-600" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "border-l-red-500 bg-red-50"
      case "high":
        return "border-l-orange-500 bg-orange-50"
      case "medium":
        return "border-l-yellow-500 bg-yellow-50"
      case "low":
        return "border-l-green-500 bg-green-50"
      default:
        return "border-l-gray-500 bg-gray-50"
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleString()
  }

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch =
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.sender.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || notification.type === typeFilter
    const matchesStatus = statusFilter === "all" || (statusFilter === "read" ? notification.read : !notification.read)
    return matchesSearch && matchesType && matchesStatus
  })

  const unreadCount = notifications.filter((n) => !n.read).length
  const urgentCount = notifications.filter((n) => n.priority === "urgent").length
  const todayCount = notifications.filter((n) => {
    const today = new Date().toDateString()
    const notificationDate = new Date(n.timestamp).toDateString()
    return today === notificationDate
  }).length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Notifications</h1>
            <p className="text-gray-600">Stay updated with system alerts and case notifications</p>
          </div>
          <div className="flex gap-2">
            <Button className="bg-blue-900 hover:bg-blue-800 text-white">
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
            <Button variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-50 bg-transparent">
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Notifications</CardTitle>
              <Bell className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{notifications.length}</div>
              <p className="text-xs text-gray-500">All notifications</p>
            </CardContent>
          </Card>
          <Card className="border-yellow-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Unread</CardTitle>
              <EyeOff className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{unreadCount}</div>
              <p className="text-xs text-gray-500">Need attention</p>
            </CardContent>
          </Card>
          <Card className="border-red-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Urgent</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{urgentCount}</div>
              <p className="text-xs text-gray-500">High priority</p>
            </CardContent>
          </Card>
          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Today</CardTitle>
              <Clock className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{todayCount}</div>
              <p className="text-xs text-gray-500">Recent alerts</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="border-blue-200">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-48 border-blue-200">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="case_assigned">Case Assigned</SelectItem>
                    <SelectItem value="case_updated">Case Updated</SelectItem>
                    <SelectItem value="new_report">New Report</SelectItem>
                    <SelectItem value="evidence">Evidence</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32 border-blue-200">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="unread">Unread</SelectItem>
                    <SelectItem value="read">Read</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-50 bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications List */}
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">All Notifications</CardTitle>
            <CardDescription>{filteredNotifications.length} notifications found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                </div>
              ) : (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-lg border-l-4 transition-all hover:shadow-md ${getPriorityColor(
                      notification.priority,
                    )} ${!notification.read ? "bg-blue-50 border-blue-200" : "bg-white border-gray-200"}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-blue-900">{notification.title}</h3>
                            {!notification.read && <div className="w-2 h-2 bg-yellow-500 rounded-full flex-shrink-0" />}
                            <Badge className={getPriorityBadge(notification.priority)}>
                              {notification.priority.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-gray-700 mb-3 leading-relaxed">{notification.message}</p>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <div className="flex items-center gap-4">
                              <span className="font-medium">From: {notification.sender}</span>
                              <Badge variant="outline" className="text-xs">
                                {notification.senderRole}
                              </Badge>
                              {notification.relatedId && (
                                <Badge variant="outline" className="text-xs text-blue-600">
                                  Case: {notification.relatedId}
                                </Badge>
                              )}
                            </div>
                            <span>{formatTime(notification.timestamp)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-100">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-100">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
