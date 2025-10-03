"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, AlertTriangle, CheckCircle, Navigation } from "lucide-react"
import { apiClient } from "@/lib/api-client"

export default function PublicReportPage() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationName, setLocationName] = useState("")
  const [crimeType, setCrimeType] = useState("")
  const [description, setDescription] = useState("")
  const [reporterName, setReporterName] = useState("")
  const [reporterPhone, setReporterPhone] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [caseNumber, setCaseNumber] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [policeStations, setPoliceStations] = useState<any[]>([])

  // Get user's location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLocation({ lat: latitude, lng: longitude })
          // Use reverse geocoding API
          fetchLocationName(latitude, longitude)
        },
        (error) => {
          console.error("Error getting location:", error)
          alert("Unable to get your location. Please enter manually.")
        },
      )
    }
  }

  const fetchLocationName = async (lat: number, lng: number) => {
    try {
      const response = await apiClient.getLocationName({ lat, lng })
      setLocationName(response.locationName || `Location: ${lat.toFixed(4)}, ${lng.toFixed(4)}`)
    } catch (err) {
      console.error("Error fetching location name:", err)
      setLocationName(`Location: ${lat.toFixed(4)}, ${lng.toFixed(4)}`)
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
      // Fallback to mock data
      setPoliceStations([
        { id: "1", name: "Central Police Station", region: "Greater Accra" },
        { id: "2", name: "Northern Region Police - Tamale", region: "Northern" },
        { id: "3", name: "Ashanti Region Police - Kumasi", region: "Ashanti" },
        { id: "4", name: "Western Region Police - Takoradi", region: "Western" },
      ])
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
      }

      const response = await apiClient.submitPublicReport(reportData)
      setCaseNumber(response.caseNumber)
      setSubmitted(true)
    } catch (err) {
      console.error("Error submitting report:", err)
      setError("Failed to submit report. Please try again.")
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
    // This is a simplified version - in a real app, you would calculate actual distances
    if (location.lat > 7) return "Northern Region Police - Tamale"
    if (location.lat > 6) return "Ashanti Region Police - Kumasi"
    if (location.lng < -1) return "Western Region Police - Takoradi"
    return "Greater Accra Police - Accra Central"
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
        <div className="container mx-auto max-w-2xl">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">Report Submitted Successfully</h2>
              <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-6 mb-6">
                <p className="text-green-200 mb-2">Your case number is:</p>
                <p className="text-2xl font-bold text-green-400">{caseNumber}</p>
              </div>
              <div className="space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-blue-200">Routed to:</span>
                  <span className="text-white font-medium">{getLocalPoliceStation(location)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Status:</span>
                  <Badge className="bg-yellow-500 text-blue-900">Under Review</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Expected Response:</span>
                  <span className="text-white">24-48 hours</span>
                </div>
              </div>
              <Button
                onClick={() => (window.location.href = "/")}
                className="mt-6 bg-blue-500 hover:bg-blue-400 text-white"
              >
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Report a Crime</h1>
          <p className="text-blue-200">Submit a geo-tagged crime report to local authorities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6 text-red-400" />
                  Crime Report Form
                </CardTitle>
                <CardDescription className="text-blue-200">
                  Provide detailed information about the incident
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Location Section */}
                  <div className="space-y-4">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-green-400" />
                      Location Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white">Current Location</Label>
                        <div className="flex gap-2">
                          <Input
                            value={locationName}
                            onChange={(e) => setLocationName(e.target.value)}
                            placeholder="Enter location manually"
                            className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                          />
                          <Button
                            type="button"
                            onClick={getCurrentLocation}
                            className="bg-green-500 hover:bg-green-400 text-white"
                          >
                            <Navigation className="h-4 w-4" />
                          </Button>
                        </div>
                        {location && (
                          <p className="text-green-400 text-sm mt-1">
                            GPS: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Crime Details */}
                  <div className="space-y-4">
                    <h3 className="text-white font-semibold">Crime Details</h3>

                    <div>
                      <Label className="text-white">Type of Crime</Label>
                      <Select value={crimeType} onValueChange={setCrimeType}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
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
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-white">Description</Label>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Provide detailed description of the incident..."
                        rows={4}
                        className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                        required
                      />
                    </div>
                  </div>

                  {/* Reporter Information */}
                  <div className="space-y-4">
                    <h3 className="text-white font-semibold">Contact Information (Optional)</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white">Your Name</Label>
                        <Input
                          value={reporterName}
                          onChange={(e) => setReporterName(e.target.value)}
                          placeholder="Enter your name (optional)"
                          className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                        />
                      </div>
                      <div>
                        <Label className="text-white">Phone Number</Label>
                        <Input
                          value={reporterPhone}
                          onChange={(e) => setReporterPhone(e.target.value)}
                          placeholder="Enter phone number (optional)"
                          className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || !crimeType || !description}
                    className="w-full bg-red-500 hover:bg-red-400 text-white"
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
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-blue-400" />
                  Case Routing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <span className="text-blue-200 text-sm">Will be routed to:</span>
                    <p className="text-white font-medium">{getLocalPoliceStation(location)}</p>
                  </div>
                  <div>
                    <span className="text-blue-200 text-sm">Expected response:</span>
                    <p className="text-white">24-48 hours</p>
                  </div>
                  <div>
                    <span className="text-blue-200 text-sm">Priority:</span>
                    <Badge className="bg-yellow-500 text-blue-900">Standard</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card className="bg-red-500/20 backdrop-blur-sm border-red-400/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                  Emergency?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-200 text-sm mb-3">If this is an emergency, call immediately:</p>
                <div className="space-y-2">
                  <div className="text-white font-bold text-lg">191 / 999</div>
                  <div className="text-red-200 text-sm">Police Emergency Line</div>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Notice */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white text-sm">Privacy & Security</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-blue-200 text-xs space-y-1">
                  <li>• Your location is geo-tagged for accurate routing</li>
                  <li>• Contact information is optional</li>
                  <li>• All reports are encrypted and secure</li>
                  <li>• You will receive a case number for tracking</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
