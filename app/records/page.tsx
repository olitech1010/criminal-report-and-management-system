"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Filter, FileText, Calendar, MapPin } from "lucide-react"

export default function RecordsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Mock data - replace with actual API calls
  const records = [
    {
      id: "CR001",
      name: "John Doe",
      offense: "Theft",
      date: "2024-01-15",
      location: "Accra",
      status: "Convicted",
      severity: "Medium",
    },
    {
      id: "CR002",
      name: "Jane Smith",
      offense: "Fraud",
      date: "2024-01-10",
      location: "Kumasi",
      status: "Under Investigation",
      severity: "High",
    },
    {
      id: "CR003",
      name: "Michael Johnson",
      offense: "Assault",
      date: "2024-01-08",
      location: "Tamale",
      status: "Acquitted",
      severity: "Low",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Convicted":
        return "bg-red-500"
      case "Under Investigation":
        return "bg-yellow-500"
      case "Acquitted":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Criminal Records</h1>
          <p className="text-blue-200">Manage and search criminal records database</p>
        </div>

        {/* Search and Actions */}
        <Card className="mb-6 bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                <Input
                  placeholder="Search by name, ID, or offense..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button className="bg-yellow-500 hover:bg-yellow-400 text-blue-900">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Record
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Records Table */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Criminal Records Database
            </CardTitle>
            <CardDescription className="text-blue-200">{records.length} records found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/20">
                    <TableHead className="text-blue-200">Record ID</TableHead>
                    <TableHead className="text-blue-200">Name</TableHead>
                    <TableHead className="text-blue-200">Offense</TableHead>
                    <TableHead className="text-blue-200">Date</TableHead>
                    <TableHead className="text-blue-200">Location</TableHead>
                    <TableHead className="text-blue-200">Status</TableHead>
                    <TableHead className="text-blue-200">Severity</TableHead>
                    <TableHead className="text-blue-200">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record) => (
                    <TableRow key={record.id} className="border-white/20 hover:bg-white/5">
                      <TableCell className="text-white font-mono">{record.id}</TableCell>
                      <TableCell className="text-white font-medium">{record.name}</TableCell>
                      <TableCell className="text-white">{record.offense}</TableCell>
                      <TableCell className="text-white">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-blue-300" />
                          {record.date}
                        </div>
                      </TableCell>
                      <TableCell className="text-white">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-blue-300" />
                          {record.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(record.status)} text-white`}>{record.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getSeverityColor(record.severity)}>
                          {record.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="text-blue-300 hover:text-white hover:bg-white/10">
                          View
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
