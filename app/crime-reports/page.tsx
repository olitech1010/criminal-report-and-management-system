"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ViewReportModal } from "@/components/modals/view-report-modal"
import { UpdateReportModal } from "@/components/modals/update-report-modal"
import { apiClient } from "@/lib/api-client"
import { CrimeReport } from "@/lib/api-client"

export default function CrimeReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [updateModalOpen, setUpdateModalOpen] = useState(false)
  const [selectedReport, setSelectedReport] = useState<CrimeReport | null>(null)
  const [reports, setReports] = useState<CrimeReport[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchReports = async () => {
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
        
        if (priorityFilter !== "all") {
          filters.priority = priorityFilter
        }
        
        const response = await apiClient.getCrimeReports(filters)
        setReports(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      } catch (err) {
        console.error("Failed to fetch crime reports:", err)
        setError("Failed to load crime reports.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchReports()
  }, [searchTerm, statusFilter, priorityFilter, currentPage])

  const handleViewReport = async (reportId: string) => {
    try {
      const report = await apiClient.getCrimeReport(reportId)
      setSelectedReport(report)
      setViewModalOpen(true)
    } catch (err) {
      console.error("Failed to fetch report details:", err)
    }
  }

  const handleUpdateReport = (report: CrimeReport) => {
    setSelectedReport(report)
    setUpdateModalOpen(true)
  }

  const handleReportUpdated = async () => {
    setUpdateModalOpen(false)
    // Refresh the reports list
    const filters: Record<string, string> = {
      page: currentPage.toString(),
    }
    
    if (searchTerm) {
      filters.search = searchTerm
    }
    
    if (statusFilter !== "all") {
      filters.status = statusFilter
    }
    
    if (priorityFilter !== "all") {
      filters.priority = priorityFilter
    }
    
    try {
      const response = await apiClient.getCrimeReports(filters)
      setReports(response.data)
    } catch (err) {
      console.error("Failed to refresh crime reports:", err)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-blue-100 text-blue-800"
      case "in progress":
        return "bg-yellow-100 text-yellow-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Crime Reports</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Input
          placeholder="Search reports..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-10">Loading reports...</div>
      ) : error ? (
        <div className="text-center py-10 text-red-500">{error}</div>
      ) : reports.length === 0 ? (
        <div className="text-center py-10">No reports found matching your criteria.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <Card key={report.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{report.title}</CardTitle>
                  <Badge className={getPriorityColor(report.priority)}>{report.priority}</Badge>
                </div>
                <div className="text-sm text-gray-500">
                  Report #{report.id} | {new Date(report.reportDate).toLocaleDateString()}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm line-clamp-3">{report.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                  <Badge variant="outline">{report.location}</Badge>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => handleViewReport(report.id)}>View Details</Button>
                <Button onClick={() => handleUpdateReport(report)}>Update</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!isLoading && !error && reports.length > 0 && (
        <div className="flex justify-center mt-6">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <div className="flex items-center px-4">
              Page {currentPage} of {totalPages}
            </div>
            <Button
              variant="outline"
              onClick={() => setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev))}
              disabled={currentPage >= totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {selectedReport && (
        <>
          <ViewReportModal
            open={viewModalOpen}
            onOpenChange={setViewModalOpen}
            report={selectedReport}
          />
          <UpdateReportModal
            open={updateModalOpen}
            onOpenChange={setUpdateModalOpen}
            report={selectedReport}
            onReportUpdated={handleReportUpdated}
          />
        </>
      )}
    </div>
  )
}
