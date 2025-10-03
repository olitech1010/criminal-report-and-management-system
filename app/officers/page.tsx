"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Filter, Eye, Edit, Trash2, Users, Shield, Award, Clock, Phone, Mail, MapPin } from "lucide-react"
import { AddOfficerModal } from "@/components/modals/add-officer-modal"
import { ViewOfficerModal } from "@/components/modals/view-officer-modal"
import { apiClient } from "@/lib/api-client"

export default function OfficersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [rankFilter, setRankFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedOfficer, setSelectedOfficer] = useState<any>(null)
  const [officers, setOfficers] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchOfficers = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const filters: Record<string, string> = {
          page: currentPage.toString(),
        }
        
        if (searchTerm) {
          filters.search = searchTerm
        }
        
        if (rankFilter !== "all") {
          filters.rank = rankFilter
        }
        
        if (statusFilter !== "all") {
          filters.status = statusFilter
        }
        
        if (departmentFilter !== "all") {
          filters.department = departmentFilter
        }
        
        const response = await apiClient.getOfficers(filters)
        setOfficers(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      } catch (err) {
        console.error("Failed to fetch officers:", err)
        setError("Failed to load officers.")
        // Fallback to mock data if API fails
        setOfficers([
          {
            id: "OFF001",
            name: "Kwame Asante",
            badgeNumber: "GP001234",
            rank: "Inspector",
            department: "Criminal Investigation Department",
            assignedCases: 12,
            resolvedCases: 45,
            status: "Active",
            phone: "+233244123456",
            email: "k.asante@police.gov.gh",
            joinDate: "2018-03-15",
            performance: 92,
            location: "Accra Central Station",
            specialization: "Armed Robbery, Theft Investigation",
          },
          {
            id: "OFF002",
            name: "Ama Serwaa",
            badgeNumber: "GP001235",
            rank: "Sergeant",
            department: "Traffic Division",
            assignedCases: 8,
            resolvedCases: 67,
            status: "Active",
            phone: "+233244123457",
            email: "a.serwaa@police.gov.gh",
            joinDate: "2019-07-22",
            performance: 88,
            location: "Tema Highway Patrol",
            specialization: "Traffic Enforcement, Vehicle Crimes",
          },
          // Add more mock officers if needed
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchOfficers()
  }, [searchTerm, rankFilter, statusFilter, departmentFilter, currentPage])

  const handleViewOfficer = async (officerId: string) => {
    try {
      const officer = await apiClient.getOfficer(officerId)
      setSelectedOfficer(officer)
      setShowViewModal(true)
    } catch (err) {
      console.error("Failed to fetch officer details:", err)
      // If API fails, use the officer from the list
      const officer = officers.find(o => o.id === officerId)
      if (officer) {
        setSelectedOfficer(officer)
        setShowViewModal(true)
      }
    }
  }

  const handleAddOfficer = () => {
    setShowAddModal(true)
  }

  const handleOfficerAdded = async () => {
    setShowAddModal(false)
    // Refresh the officers list
    const filters: Record<string, string> = {
      page: currentPage.toString(),
    }
    
    if (searchTerm) {
      filters.search = searchTerm
    }
    
    if (rankFilter !== "all") {
      filters.rank = rankFilter
    }
    
    if (statusFilter !== "all") {
      filters.status = statusFilter
    }
    
    if (departmentFilter !== "all") {
      filters.department = departmentFilter
    }
    
    try {
      const response = await apiClient.getOfficers(filters)
      setOfficers(response.data)
    } catch (err) {
      console.error("Failed to refresh officers:", err)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200"
      case "On Leave":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Suspended":
        return "bg-red-100 text-red-800 border-red-200"
      case "Training":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getRankColor = (rank: string) => {
    switch (rank) {
      case "Chief Inspector":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Inspector":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "Sergeant":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Detective":
        return "bg-indigo-100 text-indigo-800 border-indigo-200"
      case "Constable":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return "text-green-600"
    if (performance >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  const getPerformanceBadge = (performance: number) => {
    if (performance >= 90) return "bg-green-100 text-green-800"
    if (performance >= 80) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  const filteredOfficers = officers.filter((officer) => {
    const matchesSearch =
      officer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      officer.badgeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      officer.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      officer.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRank = rankFilter === "all" || officer.rank === rankFilter
    const matchesStatus = statusFilter === "all" || officer.status === statusFilter
    const matchesDepartment = departmentFilter === "all" || officer.department === departmentFilter
    return matchesSearch && matchesRank && matchesStatus && matchesDepartment
  })

  const handleViewOfficer = (officer: any) => {
    setSelectedOfficer(officer)
    setShowViewModal(true)
  }

  const getDepartments = () => {
    const departments = [...new Set(officers.map((officer) => officer.department))]
    return departments
  }

  const getOfficersByStatus = (status: string) => {
    return officers.filter((officer) => officer.status === status).length
  }

  const getAveragePerformance = () => {
    const total = officers.reduce((sum, officer) => sum + officer.performance, 0)
    return Math.round(total / officers.length)
  }

  const getTotalCases = () => {
    return officers.reduce((sum, officer) => sum + officer.assignedCases, 0)
  }

  const getTotalResolved = () => {
    return officers.reduce((sum, officer) => sum + officer.resolvedCases, 0)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Officers Management</h1>
            <p className="text-gray-600">Manage police officers, assignments, and performance across Ghana</p>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="bg-blue-900 hover:bg-blue-800 text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add New Officer
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-blue-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Officers</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{officers.length}</div>
              <p className="text-xs text-gray-500">Active personnel</p>
            </CardContent>
          </Card>
          <Card className="border-yellow-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Active Cases</CardTitle>
              <Shield className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{getTotalCases()}</div>
              <p className="text-xs text-gray-500">Currently assigned</p>
            </CardContent>
          </Card>
          <Card className="border-green-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Resolved Cases</CardTitle>
              <Award className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{getTotalResolved()}</div>
              <p className="text-xs text-gray-500">Total completed</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Avg Performance</CardTitle>
              <Clock className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{getAveragePerformance()}%</div>
              <p className="text-xs text-gray-500">Overall rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Status Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-green-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-green-600">{getOfficersByStatus("Active")}</div>
              <div className="text-sm text-gray-600">Active Officers</div>
            </CardContent>
          </Card>
          <Card className="border-yellow-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-yellow-600">{getOfficersByStatus("On Leave")}</div>
              <div className="text-sm text-gray-600">On Leave</div>
            </CardContent>
          </Card>
          <Card className="border-blue-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-blue-600">{getOfficersByStatus("Training")}</div>
              <div className="text-sm text-gray-600">In Training</div>
            </CardContent>
          </Card>
          <Card className="border-red-200">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-red-600">{getOfficersByStatus("Suspended")}</div>
              <div className="text-sm text-gray-600">Suspended</div>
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
                  placeholder="Search by name, badge number, department, or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <Select value={rankFilter} onValueChange={setRankFilter}>
                  <SelectTrigger className="w-48 border-blue-200">
                    <SelectValue placeholder="Filter by rank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ranks</SelectItem>
                    <SelectItem value="Chief Inspector">Chief Inspector</SelectItem>
                    <SelectItem value="Inspector">Inspector</SelectItem>
                    <SelectItem value="Sergeant">Sergeant</SelectItem>
                    <SelectItem value="Detective">Detective</SelectItem>
                    <SelectItem value="Constable">Constable</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="w-48 border-blue-200">
                    <SelectValue placeholder="Filter by department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {getDepartments().map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48 border-blue-200">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                    <SelectItem value="Training">Training</SelectItem>
                    <SelectItem value="Suspended">Suspended</SelectItem>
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

        {/* Officers Table */}
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Police Officers</CardTitle>
            <CardDescription>{filteredOfficers.length} officers found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-semibold text-blue-900">Officer</TableHead>
                    <TableHead className="font-semibold text-blue-900">Badge & Rank</TableHead>
                    <TableHead className="font-semibold text-blue-900">Department</TableHead>
                    <TableHead className="font-semibold text-blue-900">Location</TableHead>
                    <TableHead className="font-semibold text-blue-900">Cases</TableHead>
                    <TableHead className="font-semibold text-blue-900">Performance</TableHead>
                    <TableHead className="font-semibold text-blue-900">Status</TableHead>
                    <TableHead className="font-semibold text-blue-900">Contact</TableHead>
                    <TableHead className="font-semibold text-blue-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOfficers.map((officer) => (
                    <TableRow key={officer.id} className="hover:bg-blue-50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-900 text-white rounded-full flex items-center justify-center font-semibold">
                            {officer.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <div className="font-medium text-blue-900">{officer.name}</div>
                            <div className="text-sm text-gray-500">Joined {officer.joinDate}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-mono text-sm font-medium text-blue-900">{officer.badgeNumber}</div>
                          <Badge className={getRankColor(officer.rank)}>{officer.rank}</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-sm">{officer.department}</div>
                          <div className="text-xs text-gray-500">{officer.specialization}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{officer.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="flex gap-2">
                            <div className="text-center">
                              <div className="text-lg font-semibold text-yellow-600">{officer.assignedCases}</div>
                              <div className="text-xs text-gray-500">Active</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-green-600">{officer.resolvedCases}</div>
                              <div className="text-xs text-gray-500">Resolved</div>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className={`text-lg font-semibold ${getPerformanceColor(officer.performance)}`}>
                            {officer.performance}%
                          </div>
                          <Badge className={getPerformanceBadge(officer.performance)}>
                            {officer.performance >= 90
                              ? "Excellent"
                              : officer.performance >= 80
                                ? "Good"
                                : "Needs Improvement"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(officer.status)}>{officer.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Phone className="h-3 w-3 text-gray-400" />
                            <span className="text-xs">{officer.phone}</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            <Mail className="h-3 w-3 text-gray-400" />
                            <span className="text-xs truncate max-w-32">{officer.email}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewOfficer(officer)}
                            className="text-blue-600 hover:bg-blue-100"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-green-600 hover:bg-green-100">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-100">
                            <Trash2 className="h-4 w-4" />
                          </Button>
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

      <AddOfficerModal open={showAddModal} onOpenChange={setShowAddModal} />
      <ViewOfficerModal open={showViewModal} onOpenChange={setShowViewModal} officer={selectedOfficer} />
    </DashboardLayout>
  )
}
