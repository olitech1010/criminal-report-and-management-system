"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Filter, Eye, Edit, Trash2, Calendar, MapPin, Loader2 } from "lucide-react"
import { AddCriminalRecordModal } from "@/components/modals/add-criminal-record-modal"
import { ViewCriminalRecordModal } from "@/components/modals/view-criminal-record-modal"
import { apiClient, CriminalRecord } from "@/lib/api-client"

export default function CriminalRecordsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<CriminalRecord | null>(null)
  const [criminalRecords, setCriminalRecords] = useState<CriminalRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  
  useEffect(() => {
    const fetchCriminalRecords = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await apiClient.getCriminalRecords({
          page,
          limit: 10,
          search: searchTerm || undefined
        })
        setCriminalRecords(response.data)
        setTotalPages(response.pagination.totalPages)
      } catch (err) {
        console.error("Failed to fetch criminal records:", err)
        setError("Failed to load criminal records. Please try again.")
        setCriminalRecords([])
      } finally {
        setIsLoading(false)
      }
    }
    
    fetchCriminalRecords()
  }, [page, searchTerm])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Convicted":
        return "bg-red-100 text-red-800"
      case "Under Investigation":
        return "bg-yellow-100 text-yellow-800"
      case "Pending":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredRecords = criminalRecords.filter((record) => {
    // Status filtering is done client-side since we already have the data
    const matchesStatus = statusFilter === "all" || 
      record.offenses.some(offense => offense.status === statusFilter)
    return matchesStatus
  })

  const handleViewRecord = async (record: CriminalRecord) => {
    try {
      // Fetch the full record details
      const fullRecord = await apiClient.getCriminalRecord(record.id)
      setSelectedRecord(fullRecord)
      setShowViewModal(true)
    } catch (err) {
      console.error("Failed to fetch record details:", err)
    }
  }
  
  const handleDeleteRecord = async (id: string) => {
    if (confirm("Are you sure you want to delete this record? This action cannot be undone.")) {
      try {
        await apiClient.deleteCriminalRecord(id)
        // Refresh the records
        const response = await apiClient.getCriminalRecords({
          page,
          limit: 10,
          search: searchTerm || undefined
        })
        setCriminalRecords(response.data)
      } catch (err) {
        console.error("Failed to delete record:", err)
      }
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Criminal Records</h1>
            <p className="text-gray-600">Manage and search criminal records database</p>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Record
          </Button>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name, offense, or record ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Under Investigation">Under Investigation</SelectItem>
                    <SelectItem value="Convicted">Convicted</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Records Table */}
        <Card>
          <CardHeader>
            <CardTitle>Criminal Records Database</CardTitle>
            <CardDescription>
              {isLoading ? "Loading records..." : `${filteredRecords.length} records found`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
              </div>
            ) : error ? (
              <div className="text-center py-8 text-red-500">{error}</div>
            ) : filteredRecords.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No criminal records found. Try adjusting your search criteria.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Record ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Offense</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-mono">{record.recordId}</TableCell>
                        <TableCell className="font-medium">{record.firstName} {record.lastName}</TableCell>
                        <TableCell>
                          {record.offenses.length > 0 ? record.offenses[0].offenseType : "N/A"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            {record.offenses.length > 0 ? 
                              new Date(record.offenses[0].offenseDate).toLocaleDateString() : "N/A"}
                          </div>
                        </TableCell>
                        <TableCell>{record.gender}</TableCell>
                        <TableCell>
                          {record.offenses.length > 0 && (
                            <Badge className={getStatusColor(record.offenses[0].status)}>
                              {record.offenses[0].status}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleViewRecord(record)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteRecord(record.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                {/* Pagination */}
                <div className="flex justify-between items-center mt-4">
                  <div className="text-sm text-gray-500">
                    Page {page} of {totalPages}
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page <= 1}
                    >
                      Previous
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= totalPages}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AddCriminalRecordModal open={showAddModal} onOpenChange={setShowAddModal} />
      <ViewCriminalRecordModal open={showViewModal} onOpenChange={setShowViewModal} record={selectedRecord} />
    </DashboardLayout>
  )
}
