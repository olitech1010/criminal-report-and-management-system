"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  MessageSquare,
  BarChart3,
  Shield,
  Phone,
  Mail,
  MapPin,
  AlertTriangle,
  Camera,
  CheckCircle,
  Navigation,
} from "lucide-react"
import { Label } from "@/components/ui/label"

export default function PublicPortalPage() {
  const [tipSubmitted, setTipSubmitted] = useState(false)
  const [evidenceSubmitted, setEvidenceSubmitted] = useState(false)
  const [evidenceLocation, setEvidenceLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [evidenceLocationName, setEvidenceLocationName] = useState("")
  const [evidenceDescription, setEvidenceDescription] = useState("")
  const [photos, setPhotos] = useState<FileList | null>(null)
  const [videos, setVideos] = useState<FileList | null>(null)
  const [isSubmittingEvidence, setIsSubmittingEvidence] = useState(false)

  const handleTipSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTipSubmitted(true)
    setTimeout(() => setTipSubmitted(false), 3000)
  }

  const handleEvidenceSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmittingEvidence(true)
    // Simulate API call for evidence upload
    console.log("Submitting evidence:", {
      location: evidenceLocation,
      locationName: evidenceLocationName,
      description: evidenceDescription,
      photos: photos ? Array.from(photos).map((f) => f.name) : [],
      videos: videos ? Array.from(videos).map((f) => f.name) : [],
    })
    setTimeout(() => {
      setEvidenceSubmitted(true)
      setIsSubmittingEvidence(false)
      setEvidenceLocation(null)
      setEvidenceLocationName("")
      setEvidenceDescription("")
      setPhotos(null)
      setVideos(null)
      setTimeout(() => setEvidenceSubmitted(false), 3000) // Hide success message after 3 seconds
    }, 2000)
  }

  // Get user's location for evidence
  const getEvidenceCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setEvidenceLocation({ lat: latitude, lng: longitude })
          setEvidenceLocationName(`GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
        },
        (error) => {
          console.error("Error getting location:", error)
          alert("Unable to get your location for evidence. Please enter manually.")
        },
      )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="container mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Public Safety Portal</h1>
          <p className="text-blue-200 text-lg">Ghana Police Service - Community Engagement</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Anonymous Tip Submission */}
          <div className="lg:col-span-2">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <MessageSquare className="h-6 w-6 text-yellow-400" />
                  Submit Anonymous Tip
                </CardTitle>
                <CardDescription className="text-blue-200">
                  Help keep Ghana safe by reporting suspicious activities anonymously
                </CardDescription>
              </CardHeader>
              <CardContent>
                {tipSubmitted ? (
                  <div className="text-center py-8">
                    <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-6">
                      <Shield className="h-12 w-12 text-green-400 mx-auto mb-4" />
                      <h3 className="text-white text-xl font-semibold mb-2">Tip Submitted Successfully</h3>
                      <p className="text-green-200">
                        Thank you for helping keep our community safe. Your tip has been forwarded to the appropriate
                        authorities.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleTipSubmit} className="space-y-4">
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Location of Incident</label>
                      <Input
                        placeholder="e.g., Accra Central, Kumasi Market, etc."
                        className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                      />
                    </div>
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Type of Activity</label>
                      <Input
                        placeholder="e.g., Suspicious behavior, Drug activity, etc."
                        className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                      />
                    </div>
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Description</label>
                      <Textarea
                        placeholder="Provide detailed information about what you observed..."
                        rows={4}
                        className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                      />
                    </div>
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Contact (Optional)</label>
                      <Input
                        placeholder="Phone or email (only if you want to be contacted)"
                        className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-400 text-blue-900">
                      Submit Anonymous Tip
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Upload Evidence Section */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Camera className="h-6 w-6 text-orange-400" />
                  Upload Photo/Video Evidence
                </CardTitle>
                <CardDescription className="text-blue-200">
                  Submit visual evidence to support a crime report
                </CardDescription>
              </CardHeader>
              <CardContent>
                {evidenceSubmitted ? (
                  <div className="text-center py-8">
                    <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-6">
                      <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                      <h3 className="text-white text-xl font-semibold mb-2">Evidence Submitted Successfully</h3>
                      <p className="text-green-200">
                        Your evidence has been received and will be reviewed by authorities.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleEvidenceSubmit} className="space-y-4">
                    {/* Location Section for Evidence */}
                    <div className="space-y-2">
                      <h3 className="text-white font-semibold flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-green-400" />
                        Location of Evidence
                      </h3>
                      <div className="flex gap-2">
                        <Input
                          value={evidenceLocationName}
                          onChange={(e) => setEvidenceLocationName(e.target.value)}
                          placeholder="Enter location manually or use GPS"
                          className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                        />
                        <Button
                          type="button"
                          onClick={getEvidenceCurrentLocation}
                          className="bg-green-500 hover:bg-green-400 text-white"
                        >
                          <Navigation className="h-4 w-4" />
                        </Button>
                      </div>
                      {evidenceLocation && (
                        <p className="text-green-400 text-sm mt-1">
                          GPS: {evidenceLocation.lat.toFixed(4)}, {evidenceLocation.lng.toFixed(4)}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="evidence-description" className="text-white text-sm font-medium mb-2 block">
                        Description of Evidence
                      </Label>
                      <Textarea
                        id="evidence-description"
                        value={evidenceDescription}
                        onChange={(e) => setEvidenceDescription(e.target.value)}
                        placeholder="Describe what the photos/videos show..."
                        rows={3}
                        className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="photos" className="text-white text-sm font-medium mb-2 block">
                        Upload Photos
                      </Label>
                      <Input
                        id="photos"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => setPhotos(e.target.files)}
                        className="bg-white/10 border-white/20 text-white file:text-white file:bg-blue-700 hover:file:bg-blue-600"
                      />
                    </div>
                    <div>
                      <Label htmlFor="videos" className="text-white text-sm font-medium mb-2 block">
                        Upload Videos
                      </Label>
                      <Input
                        id="videos"
                        type="file"
                        accept="video/*"
                        multiple
                        onChange={(e) => setVideos(e.target.files)}
                        className="bg-white/10 border-white/20 text-white file:text-white file:bg-blue-700 hover:file:bg-blue-600"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmittingEvidence || (!photos && !videos) || !evidenceDescription}
                      className="w-full bg-orange-500 hover:bg-orange-400 text-white"
                    >
                      {isSubmittingEvidence ? "Submitting Evidence..." : "Submit Evidence"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Crime Statistics */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <BarChart3 className="h-6 w-6 text-blue-400" />
                  Public Crime Statistics
                </CardTitle>
                <CardDescription className="text-blue-200">
                  Transparency in crime data for public awareness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-white">-12%</div>
                    <div className="text-blue-200 text-sm">Crime Rate</div>
                    <Badge className="bg-green-500 text-white mt-1">Decreased</Badge>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-white">89%</div>
                    <div className="text-blue-200 text-sm">Response Rate</div>
                    <Badge className="bg-blue-500 text-white mt-1">Improved</Badge>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-white">156</div>
                    <div className="text-blue-200 text-sm">Cases Solved</div>
                    <Badge className="bg-yellow-500 text-blue-900 mt-1">This Month</Badge>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-white">24/7</div>
                    <div className="text-blue-200 text-sm">Emergency Line</div>
                    <Badge className="bg-red-500 text-white mt-1">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Emergency Contacts */}
            <Card className="bg-red-500/20 backdrop-blur-sm border-red-400/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <AlertTriangle className="h-6 w-6 text-red-400" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-red-400" />
                  <div>
                    <div className="text-white font-semibold">Emergency</div>
                    <div className="text-red-200">191 / 999</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-red-400" />
                  <div>
                    <div className="text-white font-semibold">Police Hotline</div>
                    <div className="text-red-200">+233 302 773906</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-red-400" />
                  <div>
                    <div className="text-white font-semibold">Tips Email</div>
                    <div className="text-red-200">tips@police.gov.gh</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Shield className="h-6 w-6 text-green-400" />
                  Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-blue-200 text-sm">• Always be aware of your surroundings</div>
                <div className="text-blue-200 text-sm">• Keep emergency contacts readily available</div>
                <div className="text-blue-200 text-sm">• Report suspicious activities immediately</div>
                <div className="text-blue-200 text-sm">• Avoid displaying valuable items in public</div>
                <div className="text-blue-200 text-sm">• Use well-lit and populated routes at night</div>
              </CardContent>
            </Card>

            {/* Police Stations */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <MapPin className="h-6 w-6 text-blue-400" />
                  Nearby Stations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-white font-medium">Accra Central Police</div>
                  <div className="text-blue-200 text-sm">Ring Road Central, Accra</div>
                </div>
                <div>
                  <div className="text-white font-medium">Kumasi Central Police</div>
                  <div className="text-blue-200 text-sm">Kejetia, Kumasi</div>
                </div>
                <div>
                  <div className="text-white font-medium">Tamale Police Station</div>
                  <div className="text-blue-200 text-sm">Central Market, Tamale</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
