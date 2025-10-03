"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Bell, AlertTriangle, FileText, Users, Shield, X, Eye } from "lucide-react"
import Link from "next/link"

interface Notification {
  id: string
  title: string
  message: string
  type: "urgent" | "case_assigned" | "case_updated" | "new_report" | "system" | "evidence"
  priority: "urgent" | "high" | "medium" | "low"
  timestamp: string
  read: boolean
  sender?: string
  relatedId?: string
}

export function NotificationDropdown() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Emergency Case Assignment",
      message: "Armed robbery case RPT001 has been assigned to you. Immediate attention required.",
      type: "urgent",
      priority: "urgent",
      timestamp: "2024-01-20T10:30:00Z",
      read: false,
      sender: "Chief Inspector Mensah",
      relatedId: "RPT001",
    },
    {
      id: "2",
      title: "Case Status Update",
      message: "Domestic violence case RPT002 has been updated with new evidence.",
      type: "case_updated",
      priority: "high",
      timestamp: "2024-01-20T09:15:00Z",
      read: false,
      sender: "Officer Grace Osei",
      relatedId: "RPT002",
    },
    {
      id: "3",
      title: "New Crime Report",
      message: "Cybercrime report submitted from Kumasi Tech Hub requires investigation.",
      type: "new_report",
      priority: "medium",
      timestamp: "2024-01-20T08:45:00Z",
      read: true,
      sender: "Public Report System",
      relatedId: "RPT003",
    },
    {
      id: "4",
      title: "Officer Assignment",
      message: "You have been assigned to the Narcotics Division task force.",
      type: "case_assigned",
      priority: "medium",
      timestamp: "2024-01-19T16:20:00Z",
      read: true,
      sender: "Admin Department",
    },
    {
      id: "5",
      title: "System Maintenance",
      message: "Scheduled system maintenance will occur tonight from 11 PM to 2 AM.",
      type: "system",
      priority: "low",
      timestamp: "2024-01-19T14:00:00Z",
      read: true,
      sender: "IT Department",
    },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "case_assigned":
        return <Users className="h-4 w-4 text-blue-600" />
      case "case_updated":
        return <FileText className="h-4 w-4 text-orange-600" />
      case "new_report":
        return <Shield className="h-4 w-4 text-green-600" />
      case "system":
        return <Bell className="h-4 w-4 text-gray-600" />
      default:
        return <Bell className="h-4 w-4 text-gray-600" />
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

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative text-white hover:bg-blue-800">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-yellow-500 text-blue-900 text-xs font-bold">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-96 p-0" align="end">
        <div className="p-4 border-b bg-blue-900 text-white">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Notifications</h3>
            <Badge className="bg-yellow-500 text-blue-900">{unreadCount} unread</Badge>
          </div>
        </div>
        <ScrollArea className="h-96">
          <div className="p-2">
            {notifications.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 mb-2 rounded-lg border-l-4 transition-colors hover:bg-gray-50 ${getPriorityColor(
                    notification.priority,
                  )} ${!notification.read ? "bg-blue-50" : ""}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3 flex-1">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-sm text-blue-900 truncate">{notification.title}</h4>
                          {!notification.read && <div className="w-2 h-2 bg-yellow-500 rounded-full flex-shrink-0" />}
                        </div>
                        <p className="text-xs text-gray-600 mb-2 line-clamp-2">{notification.message}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{notification.sender}</span>
                          <span>{formatTime(notification.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markAsRead(notification.id)}
                          className="h-6 w-6 p-0 hover:bg-blue-100"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteNotification(notification.id)}
                        className="h-6 w-6 p-0 hover:bg-red-100 text-red-600"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
        <DropdownMenuSeparator />
        <div className="p-3">
          <Link href="/notifications">
            <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white">View All Notifications</Button>
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
