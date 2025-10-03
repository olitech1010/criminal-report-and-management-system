"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Search, User, Shield, Clock } from "lucide-react"

interface AssignOfficerModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  report: any
}

export function AssignOfficerModal({ open, onOpenChange, report }: AssignOfficerModalProps) {
  const [selectedOfficer, setSelectedOfficer] = useState("")
  const [priority, setPriority] = useState("")
  const [deadline, setDeadline] = useState("")
  const [notes, setNotes] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  // Mock available officers
  const availableOfficers = [
    {
      id: "OFF001",
      name: "Kwame Asante",
      rank: "Inspector",
      department: "Criminal Investigation Department",
      currentCases: 12,
      specialization: "Armed Robbery, Theft",
      availability: "Available",
    },
    {
      id: "OFF002",
      name: "Ama Serwaa",
      rank: "Sergeant",
      department: "Traffic Division",
      currentCases: 8,
      specialization: "Traffic Crimes, Vehicle Theft",
      availability: "Available",
    },
    {
      id: "OFF003",
      name: "John Mensah",
      rank: "Chief Inspector",
      department: "Narcotics Division",
      currentCases: 15,
      specialization: "Drug Crimes, Organized Crime",
      availability: "Busy",
    },
    {
      id: "OFF004",
      name: "Grace Osei",
      rank: "Constable",
      department: "Cybercrime Unit",
      currentCases: 6,
      specialization: "Cybercrime, Fraud",
      availability: "Available",
    },
    {
      id: "OFF005",
      name: "Samuel Boateng",
      rank: "Detective",
      department: "Fraud Investigation",
      currentCases: 10,
      specialization: "Financial Crimes, Fraud",
      availability: "Available",
    },
  ]

  const filteredOfficers = availableOfficers.filter(
    (officer) =>
      officer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      officer.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      officer.specialization.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedOfficer) {
      toast({
        title: "Error",
        description: "Please select an officer to assign the case.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const officer = availableOfficers.find((o) => o.id === selectedOfficer)
      toast({
        title: "Case assigned successfully",
        description: `Report ${report?.id} has been assigned to ${officer?.name}.`,
      })
      setIsLoading(false)
      onOpenChange(false)
      // Reset form
      setSelectedOfficer("")
      setPriority("")
      setDeadline("")
      setNotes("")
      setSearchTerm("")
    }, 1000)
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "Available":
        return "bg-green-100 text-green-800"
      case "Busy":
        return "bg-yellow-100 text-yellow-800"
      case "Unavailable":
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

  if (!report) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-blue-900 flex items-center gap-2">
            <Shield className="h-5 w-5 text-yellow-500" />
            Assign Officer to Case
          </DialogTitle>
          <DialogDescription>
            Assign a qualified officer to handle report <strong>{report.id}</strong> - {report.type}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Case Summary */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">Case Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Report ID:</span> {report.id}
                </div>
                <div>
                  <span className="font-medium">Type:</span> {report.type}
                </div>
                <div>
                  <span className="font-medium">Location:</span> {report.location}
                </div>
                <div>
                  <span className="font-medium">Priority:</span>{" "}
                  <Badge
                    className={
                      report.priority === "Urgent" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                    }
                  >
                    {report.priority}
                  </Badge>
                </div>
              </div>
              <div className="mt-2">
                <span className="font-medium">Description:</span>
                <p className="text-sm text-gray-700 mt-1">{report.description}</p>
              </div>
            </div>

            {/* Officer Search */}
            <div className="space-y-2">
              <Label htmlFor="officer-search">Search Officers</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="officer-search"
                  placeholder="Search by name, department, or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Officer Selection */}
            <div className="space-y-2">
              <Label>Select Officer *</Label>
              <div className="max-h-64 overflow-y-auto border border-blue-200 rounded-lg">
                {filteredOfficers.map((officer) => (
                  <div
                    key={officer.id}
                    className={`p-3 border-b border-gray-100 cursor-pointer transition-colors hover:bg-blue-50 ${
                      selectedOfficer === officer.id ? "bg-blue-100 border-blue-300" : ""
                    }`}
                    onClick={() => setSelectedOfficer(officer.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="officer"
                          value={officer.id}
                          checked={selectedOfficer === officer.id}
                          onChange={() => setSelectedOfficer(officer.id)}
                          className="text-blue-600"
                        />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <User className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-blue-900">{officer.name}</span>
                            <Badge className={getRankColor(officer.rank)}>{officer.rank}</Badge>
                          </div>
                          <div className="text-sm text-gray-600 mb-1">{officer.department}</div>
                          <div className="text-xs text-gray-500">Specialization: {officer.specialization}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getAvailabilityColor(officer.availability)}>{officer.availability}</Badge>
                        <div className="text-xs text-gray-500 mt-1">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {officer.currentCases} active cases
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Assignment Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Assignment Priority</Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger className="border-blue-200">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent - Immediate Action</SelectItem>
                    <SelectItem value="high">High - Within 24 hours</SelectItem>
                    <SelectItem value="medium">Medium - Within 3 days</SelectItem>
                    <SelectItem value="low">Low - Within 1 week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="deadline">Expected Completion</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="border-blue-200 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Assignment Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any specific instructions or important details for the assigned officer..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="border-blue-200 focus:border-blue-500"
                rows={3}
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-blue-900 hover:bg-blue-800 text-white">
              {isLoading ? "Assigning..." : "Assign Officer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
