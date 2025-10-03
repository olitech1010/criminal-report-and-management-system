"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { User, Shield, Phone, Mail, Calendar, BarChart3 } from "lucide-react"

interface ViewOfficerModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  officer: any
}

export function ViewOfficerModal({ open, onOpenChange, officer }: ViewOfficerModalProps) {
  if (!officer) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "On Leave":
        return "bg-yellow-100 text-yellow-800"
      case "Suspended":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRankColor = (rank: string) => {
    switch (rank) {
      case "Chief Inspector":
        return "bg-blue-100 text-blue-800"
      case "Inspector":
        return "bg-purple-100 text-purple-800"
      case "Sergeant":
        return "bg-orange-100 text-orange-800"
      case "Detective":
        return "bg-indigo-100 text-indigo-800"
      case "Constable":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return "text-green-600"
    if (performance >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-blue-900">
            <Shield className="h-5 w-5 text-yellow-500" />
            Officer Profile
          </DialogTitle>
          <DialogDescription>Badge Number: {officer.badgeNumber}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-900">
              <User className="h-5 w-5" />
              Personal Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Full Name</label>
                <p className="text-lg font-medium">{officer.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Badge Number</label>
                <p className="text-lg font-mono">{officer.badgeNumber}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Rank</label>
                <Badge className={getRankColor(officer.rank)}>{officer.rank}</Badge>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <Badge className={getStatusColor(officer.status)}>{officer.status}</Badge>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-900">
              <Phone className="h-5 w-5" />
              Contact Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  Phone Number
                </label>
                <p className="text-lg">{officer.phone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  Email Address
                </label>
                <p className="text-lg">{officer.email}</p>
              </div>
            </div>
          </div>

          {/* Department Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-900">
              <Shield className="h-5 w-5" />
              Department Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Department</label>
                <p className="text-lg font-medium">{officer.department}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Join Date
                </label>
                <p className="text-lg">{officer.joinDate}</p>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-900">
              <BarChart3 className="h-5 w-5" />
              Performance Metrics
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="text-2xl font-bold text-yellow-600">{officer.assignedCases}</div>
                <div className="text-sm text-gray-600">Assigned Cases</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="text-2xl font-bold text-green-600">{officer.resolvedCases}</div>
                <div className="text-sm text-gray-600">Resolved Cases</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className={`text-2xl font-bold ${getPerformanceColor(officer.performance)}`}>
                  {officer.performance}%
                </div>
                <div className="text-sm text-gray-600">Performance Rating</div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button className="bg-blue-900 hover:bg-blue-800 text-white">Edit Officer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
