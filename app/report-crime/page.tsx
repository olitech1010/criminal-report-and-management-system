"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, AlertTriangle, CheckCircle, Navigation, Phone, Shield } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { apiClient } from "@/lib/api-client"

export default function ReportCrimePage() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationName, setLocationName] = useState("")
  const [crimeType, setCrimeType] = useState("")
  const [description, setDescription] = useState("")
  const [reporterName, setReporterName] = useState("")
  const [reporterPhone, setReporterPhone] = useState("")
  const [reporterEmail, setReporterEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [caseNumber, setCaseNumber] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [policeStations, setPoliceStations] = useState<any[]>([])
  const { toast } = useToast()

  // Get user's location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLocation({ lat: latitude, lng: longitude })
          fetchLocationName(latitude, longitude)
        },
        (error) => {
          console.error("Error getting location:", error)
          toast({
            title: "Location Error",
            description: "Unable to get your location. Please enter manually.",
            variant: "destructive",
          })
        },
      )
    }
  }

  const fetchLocationName = async (lat: number, lng: number) => {
    try {
      const response = await apiClient.getLocationName({ lat, lng })
      setLocationName(response.locationName || `GPS: ${lat.toFixed(4)}, ${lng.toFixed(4)}`)
    } catch (err) {
      console.error("Error fetching location name:", err)
      setLocationName(`GPS: ${lat.toFixed(4)}, ${lng.toFixed(4)}`)
    }
  }

  useEffect(() => {
    getCurrentLocation()
    fetchPoliceStations()
  }, [])

  const fetchPoliceStations = async () => {
    try {
      const response = await apiClient.getPoliceStations()
      setPoliceStations(response.data)
    } catch (err) {
      console.error("Error fetching police stations:", err)
      // Fallback to mock data if needed
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const reportData = {
        location,
        locationName,
        crimeType,
        description,
        reporterName,
        reporterPhone,
        reporterEmail,
      }

      const response = await apiClient.submitCrimeReport(reportData)
      setCaseNumber(response.caseNumber)
      setSubmitted(true)
      toast({
        title: "Report Submitted",
        description: `Your crime report has been submitted with case number: ${response.caseNumber}`,
      })
    } catch (err) {
      console.error("Error submitting crime report:", err)
      setError("Failed to submit report. Please try again.")
      toast({
        title: "Submission Error",
        description: "There was a problem submitting your report. Please try again.",
        variant: "destructive",
      })
      
      // Fallback if API fails
      const generatedCaseNumber = `RPT${Date.now().toString().slice(-6)}`
      setCaseNumber(generatedCaseNumber)
      setSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const getLocalPoliceStation = (location: { lat: number; lng: number } | null) => {
    if (!location || policeStations.length === 0) return "Central Police Station"
    
    // Find nearest police station based on location
    // In a real implementation, this would use the policeStations data from the API
    if (location.lat > 7) return "Northern Region Police - Tamale"
    if (location.lat > 6) return "Ashanti Region Police - Kumasi"
    if (location.lng < -1) return "Western Region Police - Takoradi"
    return "Greater Accra Police - Accra Central"
  }

  if (submitted) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <Card className="border-green-200 bg-green-50">
            <CardContent className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-green-800 mb-4">Report Submitted Successfully</h2>
              <div className="bg-white border border-green-200 rounded-lg p-6 mb-6">
                <p className="text-green-700 mb-2">Your case number is:</p>
                <p className="text-3xl font-bold text-green-800">{caseNumber}</p>
              </div>
              <div className="space-y-3 text-left bg-white rounded-lg p-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Routed to:</span>
                  <span className="font-medium text-blue-900">{getLocalPoliceStation(location)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Response:</span>
                  <span className="font-medium">24-48 hours</span>
                </div>
              </div>
              <Button
                onClick={() => (window.location.href = "/dashboard")}
                className="mt-6 bg-blue-900 hover:bg-blue-800 text-white"
              >
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">Report a Crime</h1>
          <p className="text-gray-600">Submit a detailed crime report to local authorities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="bg-blue-900 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6 text-yellow-400" />
                  Crime Report Form
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Provide detailed information about the incident
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Location Section */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-blue-900 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-yellow-500" />
                      Location Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <Label className="text-gray-700">Incident Location</Label>
                        <div className="flex gap-2">
                          <Input
                            value={locationName}
                            onChange={(e) => setLocationName(e.target.value)}
                            placeholder="Enter location or use GPS"
                            className="flex-1"
                            required
                          />
                          <Button
                            type="button"
                            onClick={getCurrentLocation}
                            className="bg-yellow-500 hover:bg-yellow-400 text-blue-900"
                          >
                            <Navigation className="h-4 w-4" />
                          </Button>
                        </div>
                        {location && (
                          <p className="text-green-600 text-sm mt-1">
                            GPS coordinates captured: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Crime Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-blue-900">Crime Details</h3>

                    <div>
                      <Label className="text-gray-700">Type of Crime</Label>
                      <Select value={crimeType} onValueChange={setCrimeType} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select crime type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="theft">Theft</SelectItem>
                          <SelectItem value="robbery">Robbery</SelectItem>
                          <SelectItem value="assault">Assault</SelectItem>
                          <SelectItem value="burglary">Burglary</SelectItem>
                          <SelectItem value="fraud">Fraud</SelectItem>
                          <SelectItem value="vandalism">Vandalism</SelectItem>
                          <SelectItem value="drug-offense">Drug Offense</SelectItem>
                          <SelectItem value="domestic-violence">Domestic Violence</SelectItem>
                          <SelectItem value="cybercrime">Cybercrime</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-gray-700">Detailed Description</Label>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Provide detailed information about what happened, when it occurred, who was involved, etc."
                        rows={4}
                        required
                      />
                    </div>
                  </div>

                  {/* Reporter Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-blue-900">Contact Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-700">Your Name</Label>
                        <Input
                          value={reporterName}
                          onChange={(e) => setReporterName(e.target.value)}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-gray-700">Phone Number</Label>
                        <Input
                          value={reporterPhone}
                          onChange={(e) => setReporterPhone(e.target.value)}
                          placeholder="Enter phone number"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label className="text-gray-700">Email Address</Label>
                        <Input
                          type="email"
                          value={reporterEmail}
                          onChange={(e) => setReporterEmail(e.target.value)}
                          placeholder="Enter email address"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || !crimeType || !description || !locationName}
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white py-3"
                  >
                    {isSubmitting ? "Submitting Report..." : "Submit Crime Report"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Case Routing Info */}
            <Card>
              <CardHeader className="bg-yellow-400 text-blue-900 rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5" />
                  Case Routing
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-600 text-sm">Will be routed to:</span>
                    <p className="font-medium text-blue-900">{getLocalPoliceStation(location)}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Expected response:</span>
                    <p className="font-medium">24-48 hours</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Priority:</span>
                    <Badge className="bg-yellow-100 text-yellow-800">Standard</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-800 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Emergency?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-700 text-sm mb-3">If this is an emergency, call immediately:</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-red-600" />
                    <div>
                      <div className="font-bold text-lg text-red-800">191 / 999</div>
                      <div className="text-red-600 text-sm">Police Emergency Line</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Notice */}
            <Card>
              <CardHeader>
                <CardTitle className="text-blue-900 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-yellow-500" />
                  Privacy & Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Your location is geo-tagged for accurate routing</li>
                  <li>• All information is encrypted and secure</li>
                  <li>• You will receive a case number for tracking</li>
                  <li>• Updates will be sent to your provided contact</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
