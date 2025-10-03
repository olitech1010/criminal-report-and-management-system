"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Filter, Eye, Edit, Trash2, Calendar, MapPin } from "lucide-react"
import { AddCriminalRecordModal } from "@/components/modals/add-criminal-record-modal"
import { ViewCriminalRecordModal } from "@/components/modals/view-criminal-record-modal"

export default function CriminalRecordsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<any>(null)

  // Mock criminal records data
  const criminalRecords = [
    {
      id: "CR001",
      name: "John Doe",
      offense: "Armed Robbery",
      dateOfCrime: "2024-01-15",
      gender: "Male",
      status: "Convicted",
      location: "Accra Central",
      age: 28,
      sentence: "5 years imprisonment",
    },
    {
      id: "CR002",
      name: "Jane Smith",
      offense: "Fraud",
      dateOfCrime: "2024-01-10",
      gender: "Female",
      status: "Under Investigation",
      location: "Kumasi",
      age: 34,
      sentence: null,
    },
    {
      id: "CR003",
      name: "Michael Johnson",
      offense: "Assault",
      dateOfCrime: "2024-01-08",
      gender: "Male",
      status: "Pending",
      location: "Tamale",
      age: 25,
      sentence: null,
    },
    {
      id: "CR004",
      name: "Sarah Wilson",
      offense: "Drug Trafficking",
      dateOfCrime: "2024-01-05",
      gender: "Female",
      status: "Convicted",
      location: "Takoradi",
      age: 31,
      sentence: "10 years imprisonment",
    },
    {
      id: "CR005",
      name: "Robert Brown",
      offense: "Burglary",
      dateOfCrime: "2024-01-03",
      gender: "Male",
      status: "Under Investigation",
      location: "Cape Coast",
      age: 29,
      sentence: null,
    },
  ]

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
    const matchesSearch =
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.offense.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || record.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleViewRecord = (record: any) => {
    setSelectedRecord(record)
    setShowViewModal(true)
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
            <CardDescription>{filteredRecords.length} records found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Record ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Offense</TableHead>
                    <TableHead>Date of Crime</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-mono">{record.id}</TableCell>
                      <TableCell className="font-medium">{record.name}</TableCell>
                      <TableCell>{record.offense}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          {record.dateOfCrime}
                        </div>
                      </TableCell>
                      <TableCell>{record.gender}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          {record.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleViewRecord(record)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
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

      <AddCriminalRecordModal open={showAddModal} onOpenChange={setShowAddModal} />
      <ViewCriminalRecordModal open={showViewModal} onOpenChange={setShowViewModal} record={selectedRecord} />
    </DashboardLayout>
  )
}
