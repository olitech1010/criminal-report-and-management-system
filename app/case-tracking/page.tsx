"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, FileText, MapPin, User, Gavel, AlertTriangle } from "lucide-react"
import { apiClient } from "@/lib/api-client"

export default function CaseTrackingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [cases, setCases] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchCases = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const filters: Record<string, string> = {
          page: currentPage.toString(),
        }
        
        if (searchTerm) {
          filters.search = searchTerm
        }
        
        if (statusFilter !== "all") {
          filters.status = statusFilter
        }
        
        if (typeFilter !== "all") {
          filters.type = typeFilter
        }
        
        const response = await apiClient.getCases(filters)
        setCases(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      } catch (err) {
        console.error("Failed to fetch cases:", err)
        setError("Failed to load cases.")
        // Fallback to mock data if API fails
        setCases([
          {
            id: "CASE001",
            type: "Investigation",
            title: "Armed Robbery - Accra Central Bank",
            suspect: "John Doe",
            officer: "Officer Kwame Asante",
            status: "Under Investigation",
            priority: "High",
            date: "2024-01-20",
            location: "Accra Central",
            stage: "Evidence Collection",
            progress: 65,
          },
          {
            id: "CASE002",
            type: "Arrest",
            title: "Drug Possession - Kumasi Market",
            suspect: "Jane Smith",
            officer: "Officer Ama Serwaa",
            status: "Arrested",
            priority: "Medium",
            date: "2024-01-18",
            location: "Kumasi",
            stage: "Awaiting Trial",
            progress: 80,
          },
          {
            id: "CASE003",
            type: "Conviction",
            title: "Fraud - Mobile Money Scam",
            suspect: "Michael Johnson",
            officer: "Officer John Mensah",
            status: "Convicted",
            priority: "High",
            date: "2024-01-15",
            location: "Tamale",
            stage: "Sentenced",
            progress: 100,
          },
          // Add more mock cases if needed
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchCases()
  }, [searchTerm, statusFilter, typeFilter, currentPage])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Under Investigation":
        return "bg-yellow-500"
      case "Arrested":
        return "bg-blue-500"
      case "Convicted":
        return "bg-green-500"
      case "Acquitted":
        return "bg-gray-500"
      case "Dismissed":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Investigation":
        return <Search className="h-4 w-4" />
      case "Arrest":
        return <User className="h-4 w-4" />
      case "Conviction":
        return <Gavel className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const filteredCases = cases.filter((case_) => {
    const matchesSearch =
      case_.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.suspect.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || case_.status === statusFilter
    const matchesType = typeFilter === "all" || case_.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Case Tracking System</h1>
          <p className="text-blue-200">Track arrests, convictions, and investigations</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Active Investigations</CardTitle>
              <Search className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {cases.filter((c) => c.type === "Investigation").length}
              </div>
              <p className="text-xs text-blue-200">Ongoing cases</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Recent Arrests</CardTitle>
              <User className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{cases.filter((c) => c.type === "Arrest").length}</div>
              <p className="text-xs text-blue-200">This month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Convictions</CardTitle>
              <Gavel className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{cases.filter((c) => c.type === "Conviction").length}</div>
              <p className="text-xs text-blue-200">Successful prosecutions</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Success Rate</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">78%</div>
              <p className="text-xs text-blue-200">Case resolution rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6 bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                <Input
                  placeholder="Search by case ID, title, or suspect name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Under Investigation">Under Investigation</SelectItem>
                    <SelectItem value="Arrested">Arrested</SelectItem>
                    <SelectItem value="Convicted">Convicted</SelectItem>
                    <SelectItem value="Acquitted">Acquitted</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Investigation">Investigation</SelectItem>
                    <SelectItem value="Arrest">Arrest</SelectItem>
                    <SelectItem value="Conviction">Conviction</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cases Table */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Case Management Dashboard
            </CardTitle>
            <CardDescription className="text-blue-200">{filteredCases.length} cases found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/20">
                    <TableHead className="text-blue-200">Case ID</TableHead>
                    <TableHead className="text-blue-200">Type</TableHead>
                    <TableHead className="text-blue-200">Title</TableHead>
                    <TableHead className="text-blue-200">Suspect</TableHead>
                    <TableHead className="text-blue-200">Officer</TableHead>
                    <TableHead className="text-blue-200">Status</TableHead>
                    <TableHead className="text-blue-200">Priority</TableHead>
                    <TableHead className="text-blue-200">Progress</TableHead>
                    <TableHead className="text-blue-200">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCases.map((case_) => (
                    <TableRow key={case_.id} className="border-white/20 hover:bg-white/5">
                      <TableCell className="text-white font-mono">{case_.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(case_.type)}
                          <span className="text-white">{case_.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-white font-medium">{case_.title}</div>
                          <div className="text-blue-300 text-sm flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {case_.location}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-white">{case_.suspect}</TableCell>
                      <TableCell className="text-white">{case_.officer}</TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(case_.status)} text-white`}>{case_.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getPriorityColor(case_.priority)}>
                          {case_.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-700 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${case_.progress}%` }} />
                          </div>
                          <span className="text-white text-sm">{case_.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="text-blue-300 hover:text-white hover:bg-white/10">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
