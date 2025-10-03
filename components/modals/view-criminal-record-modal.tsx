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
import { Calendar, MapPin, User, FileText, Gavel } from "lucide-react"

interface ViewCriminalRecordModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  record: any
}

export function ViewCriminalRecordModal({ open, onOpenChange, record }: ViewCriminalRecordModalProps) {
  if (!record) return null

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Criminal Record Details
          </DialogTitle>
          <DialogDescription>Record ID: {record.id}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <User className="h-5 w-5" />
              Personal Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Full Name</label>
                <p className="text-lg font-medium">{record.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Age</label>
                <p className="text-lg">{record.age} years old</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Gender</label>
                <p className="text-lg">{record.gender}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
              </div>
            </div>
          </div>

          {/* Crime Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Crime Information
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Offense</label>
                <p className="text-lg font-medium text-red-600">{record.offense}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Date of Crime
                  </label>
                  <p className="text-lg">{record.dateOfCrime}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    Location
                  </label>
                  <p className="text-lg">{record.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sentence Information */}
          {record.sentence && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Gavel className="h-5 w-5" />
                Sentence Information
              </h3>
              <div>
                <label className="text-sm font-medium text-gray-500">Sentence</label>
                <p className="text-lg font-medium">{record.sentence}</p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>Edit Record</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
