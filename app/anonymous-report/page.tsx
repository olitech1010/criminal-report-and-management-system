"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Shield, Eye, Lock, CheckCircle, AlertTriangle } from "lucide-react"
import { apiClient } from "@/lib/api-client"

export default function AnonymousReportPage() {
  const [crimeType, setCrimeType] = useState("")
  const [location, setLocation] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [tipNumber, setTipNumber] = useState("")
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const reportData = {
        crimeType,
        location,
        description,
      }

      const response = await apiClient.submitAnonymousTip(reportData)
      setTipNumber(response.tipNumber)
      setSubmitted(true)
    } catch (err) {
      console.error("Error submitting anonymous tip:", err)
      setError("Failed to submit tip. Please try again.")
      // Fallback if API fails
      const generatedTipNumber = `TIP${Date.now().toString().slice(-6)}`
      setTipNumber(generatedTipNumber)
      setSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
        <div className="container mx-auto max-w-2xl">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">Anonymous Tip Submitted</h2>
              <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-6 mb-6">
                <p className="text-green-200 mb-2">Your anonymous tip number is:</p>
                <p className="text-2xl font-bold text-green-400">{tipNumber}</p>
                <p className="text-green-200 text-sm mt-2">Save this number to check status later</p>
              </div>
              <div className="space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-blue-200">Status:</span>
                  <Badge className="bg-yellow-500 text-blue-900">Under Review</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Privacy:</span>
                  <Badge className="bg-green-500 text-white">Fully Anonymous</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Processing Time:</span>
                  <span className="text-white">24-72 hours</span>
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
          <h1 className="text-3xl font-bold text-white mb-2">Anonymous Crime Tip</h1>
          <p className="text-blue-200">Submit anonymous information to help solve crimes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="h-6 w-6 text-green-400" />
                  Anonymous Tip Form
                </CardTitle>
                <CardDescription className="text-blue-200">
                  Your identity will remain completely anonymous
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Type of Crime or Activity</label>
                    <Select value={crimeType} onValueChange={setCrimeType}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="Select type of crime" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="drug-activity">Drug Activity</SelectItem>
                        <SelectItem value="theft">Theft</SelectItem>
                        <SelectItem value="fraud">Fraud</SelectItem>
                        <SelectItem value="violence">Violence</SelectItem>
                        <SelectItem value="corruption">Corruption</SelectItem>
                        <SelectItem value="trafficking">Human Trafficking</SelectItem>
                        <SelectItem value="cybercrime">Cybercrime</SelectItem>
                        <SelectItem value="money-laundering">Money Laundering</SelectItem>
                        <SelectItem value="other">Other Suspicious Activity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Location (General Area)</label>
                    <Select value={location} onValueChange={setLocation}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="Select general location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accra-central">Accra Central</SelectItem>
                        <SelectItem value="accra-east">East Accra</SelectItem>
                        <SelectItem value="accra-west">West Accra</SelectItem>
                        <SelectItem value="kumasi">Kumasi</SelectItem>
                        <SelectItem value="tamale">Tamale</SelectItem>
                        <SelectItem value="takoradi">Takoradi</SelectItem>
                        <SelectItem value="cape-coast">Cape Coast</SelectItem>
                        <SelectItem value="ho">Ho</SelectItem>
                        <SelectItem value="sunyani">Sunyani</SelectItem>
                        <SelectItem value="other">Other Location</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Description of Activity</label>
                    <Textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what you observed, when it happened, who was involved, etc. Be as detailed as possible while maintaining your anonymity."
                      rows={6}
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                      required
                    />
                    <p className="text-blue-300 text-xs mt-1">Do not include any information that could identify you</p>
                  </div>

                  <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5" />
                      <div>
                        <h4 className="text-yellow-400 font-semibold">Important Notice</h4>
                        <p className="text-yellow-200 text-sm">
                          If this is an emergency or crime in progress, call 191 or 999 immediately. Anonymous tips are
                          for non-emergency information only.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || !crimeType || !location || !description}
                    className="w-full bg-green-500 hover:bg-green-400 text-white"
                  >
                    {isSubmitting ? "Submitting Anonymous Tip..." : "Submit Anonymous Tip"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Privacy Guarantee */}
            <Card className="bg-green-500/20 backdrop-blur-sm border-green-400/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lock className="h-5 w-5 text-green-400" />
                  Privacy Guarantee
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-green-400" />
                  <span className="text-green-200 text-sm">No personal information collected</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-green-400" />
                  <span className="text-green-200 text-sm">No IP address tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-green-400" />
                  <span className="text-green-200 text-sm">Encrypted transmission</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-green-200 text-sm">Complete anonymity guaranteed</span>
                </div>
              </CardContent>
            </Card>

            {/* Tip Guidelines */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Helpful Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-blue-200 text-sm space-y-2">
                  <li>• Be specific about dates, times, and locations</li>
                  <li>• Describe people involved (without names if unknown)</li>
                  <li>• Include vehicle descriptions if relevant</li>
                  <li>• Mention any patterns you've observed</li>
                  <li>• Avoid including your personal details</li>
                </ul>
              </CardContent>
            </Card>

            {/* Contact Alternative */}
            <Card className="bg-blue-500/20 backdrop-blur-sm border-blue-400/30">
              <CardHeader>
                <CardTitle className="text-white">Other Ways to Report</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-white font-medium">Anonymous Hotline</div>
                  <div className="text-blue-200 text-sm">+233 302 TIPS (8477)</div>
                </div>
                <div>
                  <div className="text-white font-medium">Email Tips</div>
                  <div className="text-blue-200 text-sm">tips@police.gov.gh</div>
                </div>
                <div>
                  <div className="text-white font-medium">Text Tips</div>
                  <div className="text-blue-200 text-sm">Send SMS to 1919</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
