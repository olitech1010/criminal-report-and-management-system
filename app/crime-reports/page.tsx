"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Eye, UserPlus, Clock, MapPin, AlertTriangle, FileText, Calendar, Plus } from "lucide-react"
import { AssignOfficerModal } from "@/components/modals/assign-officer-modal"

export default function CrimeReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [selectedReport, setSelectedReport] = useState<any>(null)

  // Mock crime reports data
  const crimeReports = [
    {
      id: "RPT001",
      reporter: "Anonymous",
      location: "Accra Central Market, Greater Accra",
      description: "Armed robbery at jewelry shop - Three masked individuals with weapons",
      date: "2024-01-20",
      time: "14:30",
      status: "Reported",
      priority: "Urgent",
      assignedOfficer: null,
      type: "Armed Robbery",
      evidence: ["CCTV Footage", "Witness Statements"],
      estimatedLoss: "GHS 45,000",
    },
    {
      id: "RPT002",
      reporter: "Mary Johnson",
      location: "East Legon Residential Area, Accra",
      description: "Domestic violence incident - Physical assault reported by neighbor",
      date: "2024-01-19",
      time: "22:15",
      status: "In Progress",
      priority: "High",
      assignedOfficer: "Officer Kwame Asante",
      type: "Domestic Violence",
      evidence: ["Medical Report", "Photos"],
      estimatedLoss: null,
    },
    {
      id: "RPT003",
      reporter: "John Smith",
      location: "Kumasi Tech Hub, Ashanti Region",
      description: "Cybercrime - Online banking fraud affecting multiple accounts",
      date: "2024-01-18",
      time: "09:45",
      status: "Under Investigation",
      priority: "High",
      assignedOfficer: "Officer Grace Osei",
      type: "Cybercrime",
      evidence: ["Digital Forensics", "Bank Records"],
      estimatedLoss: "GHS 125,000",
    },
    {
      id: "RPT004",
      reporter: "Sarah Wilson",
      location: "Tema Harbor, Greater Accra",
      description: "Drug trafficking suspected - Large quantity of substances found",
      date: "2024-01-17",
      time: "06:20",
      status: "Resolved",
      priority: "Urgent",
      assignedOfficer: "Officer John Mensah",
      type: "Drug Offense",
      evidence: ["Substance Analysis", "Arrest Records"],
      estimatedLoss: null,
    },
    {
      id: "RPT005",
      reporter: "Anonymous",
      location: "Tamale Central Park, Northern Region",
      description: "Vandalism of public property - Graffiti and damaged benches",
      date: "2024-01-16",
      time: "18:00",
      status: "Reported",
      priority: "Low",
      assignedOfficer: null,
      type: "Vandalism",
      evidence: ["Photos"],
      estimatedLoss: "GHS 2,500",
    },
    {
      id: "RPT006",
      reporter: "Michael Owusu",
      location: "Osu Oxford Street, Accra",
      description: "Vehicle theft - Toyota Camry stolen from parking lot",
      date: "2024-01-15",
      time: "12:30",
      status: "In Progress",
      priority: "Medium",
      assignedOfficer: "Officer Ama Serwaa",
      type: "Vehicle Theft",
      evidence: ["CCTV Footage", "Vehicle Registration"],
      estimatedLoss: "GHS 85,000",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Reported":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "In Progress":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Under Investigation":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Resolved":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent":
        return "bg-red-100 text-red-800 border-red-200"
      case "High":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const filteredReports = crimeReports.filter((report) => {
    const matchesSearch =
      report.reporter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || report.status === statusFilter
    const matchesPriority = priorityFilter === "all" || report.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleAssignOfficer = (report: any) => {
    setSelectedReport(report)
    setShowAssignModal(true)
  }

  const handleStatusUpdate = (reportId: string, newStatus: string) => {
    console.log(`Updating report ${reportId} to status: ${newStatus}`)
  }

  const getReportsByStatus = (status: string) => {
    return crimeReports.filter((report) => report.status === status).length
  }

  const getReportsByPriority = (priority: string) => {
    return crimeReports.filter((report) => report.priority === priority).length
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Crime Reports Management</h1>
            <p className="text-gray-600">Monitor, assign, and track crime incident reports across Ghana</p>
          </div>
          <Button className="bg-blue-900 hover:bg-blue-800 text-white">
            <Plus className="h-4 w-4 mr-2" />
            New Report
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-blue-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Reports</CardTitle>
              <AlertTriangle className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{crimeReports.length}</div>
              <p className="text-xs text-gray-500">All time reports</p>
            </CardContent>
          </Card>
          <Card className="border-yellow-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Assignment</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {crimeReports.filter((r) => !r.assignedOfficer).length}
              </div>
              <p className="text-xs text-gray-500">Awaiting officer assignment</p>
            </CardContent>
          </Card>
          <Card className="border-orange-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Active Cases</CardTitle>
              <UserPlus className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {getReportsByStatus("In Progress") + getReportsByStatus("Under Investigation")}
              </div>
              <p className="text-xs text-gray-500">Currently being investigated</p>
            </CardContent>
          </Card>
          <Card className="border-green-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Resolved Cases</CardTitle>
              <FileText className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{getReportsByStatus("Resolved")}</div>
              <p className="text-xs text-gray-500">Successfully closed</p>
            </CardContent>
          </Card>
        </div>

        {/* Priority Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-red-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-red-600">{getReportsByPriority("Urgent")}</div>
              <div className="text-sm text-gray-600">Urgent Priority</div>
            </CardContent>
          </Card>
          <Card className="border-orange-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-orange-600">{getReportsByPriority("High")}</div>
              <div className="text-sm text-gray-600">High Priority</div>
            </CardContent>
          </Card>
          <Card className="border-yellow-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-yellow-600">{getReportsByPriority("Medium")}</div>
              <div className="text-sm text-gray-600">Medium Priority</div>
            </CardContent>
          </Card>
          <Card className="border-green-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-green-600">{getReportsByPriority("Low")}</div>
              <div className="text-sm text-gray-600">Low Priority</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="border-blue-200">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by report ID, location, type, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48 border-blue-200">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Reported">Reported</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Under Investigation">Under Investigation</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-48 border-blue-200">
                    <SelectValue placeholder="Filter by priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="Urgent">Urgent</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-50 bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports Table */}
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Crime Reports</CardTitle>
            <CardDescription>{filteredReports.length} reports found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-semibold text-blue-900">Report ID</TableHead>
                    <TableHead className="font-semibold text-blue-900">Type</TableHead>
                    <TableHead className="font-semibold text-blue-900">Location</TableHead>
                    <TableHead className="font-semibold text-blue-900">Description</TableHead>
                    <TableHead className="font-semibold text-blue-900">Date & Time</TableHead>
                    <TableHead className="font-semibold text-blue-900">Priority</TableHead>
                    <TableHead className="font-semibold text-blue-900">Status</TableHead>
                    <TableHead className="font-semibold text-blue-900">Assigned Officer</TableHead>
                    <TableHead className="font-semibold text-blue-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReports.map((report) => (
                    <TableRow key={report.id} className="hover:bg-blue-50">
                      <TableCell className="font-mono font-medium text-blue-900">{report.id}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-blue-200 text-blue-800">
                          {report.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 max-w-xs">
                          <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
                          <span className="truncate text-sm">{report.location}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <div className="truncate text-sm" title={report.description}>
                          {report.description}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <div>
                            <div>{report.date}</div>
                            <div className="text-xs text-gray-500">{report.time}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(report.priority)}>{report.priority}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                      </TableCell>
                      <TableCell>
                        {report.assignedOfficer ? (
                          <div className="text-sm">
                            <div className="font-medium text-blue-900">{report.assignedOfficer}</div>
                            <div className="text-xs text-gray-500">Assigned</div>
                          </div>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleAssignOfficer(report)}
                            className="border-blue-900 text-blue-900 hover:bg-blue-50"
                          >
                            <UserPlus className="h-4 w-4 mr-1" />
                            Assign
                          </Button>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-100">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {report.status !== "Resolved" && (
                            <Select
                              value={report.status}
                              onValueChange={(value) => handleStatusUpdate(report.id, value)}
                            >
                              <SelectTrigger className="w-32 h-8 border-blue-200">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Reported">Reported</SelectItem>
                                <SelectItem value="In Progress">In Progress</SelectItem>
                                <SelectItem value="Under Investigation">Under Investigation</SelectItem>
                                <SelectItem value="Resolved">Resolved</SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <AssignOfficerModal open={showAssignModal} onOpenChange={setShowAssignModal} report={selectedReport} />
    </DashboardLayout>
  )
}
