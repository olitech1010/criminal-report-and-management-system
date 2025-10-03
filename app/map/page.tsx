"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Layers, Filter, TrendingUp } from "lucide-react"
import { apiClient } from "@/lib/api-client"

export default function MapPage() {
  const [selectedCrime, setSelectedCrime] = useState<string | null>(null)
  const [crimeData, setCrimeData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCrimeMapData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await apiClient.getCrimeMapData()
        setCrimeData(response.data)
      } catch (err) {
        console.error("Failed to fetch crime map data:", err)
        setError("Failed to load crime map data.")
        // Fallback to mock data if API fails
        setCrimeData([
          {
            id: 1,
            type: "Theft",
            lat: 5.6037,
            lng: -0.187,
            location: "Accra Central",
            severity: "Medium",
            date: "2024-01-15",
          },
          { id: 2, type: "Fraud", lat: 6.6885, lng: -1.6244, location: "Kumasi", severity: "High", date: "2024-01-12" },
          { id: 3, type: "Assault", lat: 9.4034, lng: -0.8424, location: "Tamale", severity: "Low", date: "2024-01-10" },
          { id: 4, type: "Burglary", lat: 5.5502, lng: -0.2174, location: "Tema", severity: "Medium", date: "2024-01-08" },
          {
            id: 5,
            type: "Drug Offense",
            lat: 4.8845,
            lng: -2.32,
            location: "Takoradi",
            severity: "High",
            date: "2024-01-05",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchCrimeMapData()
  }, [])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-red-500"
      case "Medium":
        return "bg-yellow-500"
      case "Low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Crime Mapping</h1>
          <p className="text-blue-200">Visualize crime patterns and hotspots across Ghana</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Container */}
          <div className="lg:col-span-3">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 h-[600px]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Interactive Crime Map
                </CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Layers className="h-4 w-4 mr-2" />
                    Layers
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="h-full">
                {/* Placeholder for map - In real implementation, use Mapbox or Leaflet */}
                <div className="w-full h-full bg-gray-800 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 to-blue-900/20"></div>

                  {/* Mock map markers */}
                  {crimeData.map((crime) => (
                    <div
                      key={crime.id}
                      className={`absolute w-4 h-4 rounded-full ${getSeverityColor(crime.severity)} cursor-pointer transform -translate-x-2 -translate-y-2 hover:scale-150 transition-transform`}
                      style={{
                        left: `${(crime.lng + 3) * 100}px`,
                        top: `${(10 - crime.lat) * 50}px`,
                      }}
                      onClick={() => setSelectedCrime(crime.id.toString())}
                      title={`${crime.type} - ${crime.location}`}
                    />
                  ))}

                  <div className="text-center text-white/60">
                    <MapPin className="h-16 w-16 mx-auto mb-4" />
                    <p className="text-lg">Interactive Map View</p>
                    <p className="text-sm">Click on markers to view crime details</p>
                    <p className="text-xs mt-2">Map integration with Mapbox/Leaflet will be implemented here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Crime Statistics */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Crime Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-blue-200">Total Incidents</span>
                  <Badge variant="secondary" className="bg-yellow-500 text-blue-900">
                    {crimeData.length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-200">High Severity</span>
                  <Badge className="bg-red-500 text-white">
                    {crimeData.filter((c) => c.severity === "High").length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-200">Medium Severity</span>
                  <Badge className="bg-yellow-500 text-white">
                    {crimeData.filter((c) => c.severity === "Medium").length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-200">Low Severity</span>
                  <Badge className="bg-green-500 text-white">
                    {crimeData.filter((c) => c.severity === "Low").length}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Recent Incidents */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Incidents</CardTitle>
                <CardDescription className="text-blue-200">Latest crime reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {crimeData.slice(0, 3).map((crime) => (
                  <div
                    key={crime.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedCrime === crime.id.toString() ? "bg-white/20" : "bg-white/5 hover:bg-white/10"
                    }`}
                    onClick={() => setSelectedCrime(crime.id.toString())}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-white font-medium">{crime.type}</span>
                      <Badge className={`${getSeverityColor(crime.severity)} text-white text-xs`}>
                        {crime.severity}
                      </Badge>
                    </div>
                    <p className="text-blue-200 text-sm">{crime.location}</p>
                    <p className="text-blue-300 text-xs">{crime.date}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Legend */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-blue-200 text-sm">High Severity</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span className="text-blue-200 text-sm">Medium Severity</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-blue-200 text-sm">Low Severity</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
