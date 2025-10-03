"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, Users, Lock, Database, Search, Download, Eye } from "lucide-react"
import { apiClient } from "@/lib/api-client"

export default function AuthoritiesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [authorizedAgencies, setAuthorizedAgencies] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [stats, setStats] = useState({
    dataRequests: 0,
    accessEvents: 0,
    securityAlerts: 0
  })

  useEffect(() => {
    const fetchAuthorities = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await apiClient.getAuthorities({ search: searchTerm || undefined })
        setAuthorizedAgencies(response.data)
        
        // Fetch statistics
        const statsResponse = await apiClient.getAuthorityStats()
        setStats({
          dataRequests: statsResponse.dataRequests || 0,
          accessEvents: statsResponse.accessEvents || 0,
          securityAlerts: statsResponse.securityAlerts || 0
        })
      } catch (err) {
        console.error("Failed to fetch authorities:", err)
        setError("Failed to load authorities.")
        // Fallback to mock data if API fails
        setAuthorizedAgencies([
          {
            id: "AG001",
            name: "Ghana Immigration Service",
            type: "Immigration",
            accessLevel: "Level 2",
            lastAccess: "2024-01-20",
            status: "Active",
            contact: "immigration@gov.gh",
          },
          {
            id: "AG002",
            name: "National Security",
            type: "Security",
            accessLevel: "Level 1",
            lastAccess: "2024-01-19",
            status: "Active",
            contact: "security@gov.gh",
          },
          {
            id: "AG003",
            name: "Customs Division",
            type: "Customs",
            accessLevel: "Level 3",
            lastAccess: "2024-01-18",
            status: "Active",
            contact: "customs@gra.gov.gh",
          },
          {
            id: "AG004",
            name: "Attorney General's Office",
            type: "Legal",
            accessLevel: "Level 1",
            lastAccess: "2024-01-17",
            status: "Active",
            contact: "ag@gov.gh",
          },
        ])
        
        // Mock stats
        setStats({
          dataRequests: 247,
          accessEvents: 1024,
          securityAlerts: 5
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchAuthorities()
  }, [searchTerm])

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case "Level 1":
        return "bg-red-500"
      case "Level 2":
        return "bg-yellow-500"
      case "Level 3":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Authority Data Access Portal</h1>
          <p className="text-blue-200">Secure inter-agency data sharing and access management</p>
        </div>

        {/* Access Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Authorized Agencies</CardTitle>
              <Users className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{authorizedAgencies.length}</div>
              <p className="text-xs text-blue-200">Active partnerships</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Data Requests</CardTitle>
              <Database className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">247</div>
              <p className="text-xs text-blue-200">This month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Security Level</CardTitle>
              <Lock className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">High</div>
              <p className="text-xs text-blue-200">256-bit encryption</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Compliance</CardTitle>
              <Shield className="h-4 w-4 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">100%</div>
              <p className="text-xs text-blue-200">Audit compliance</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Authorized Agencies Table */}
          <div className="lg:col-span-2">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Authorized Government Agencies
                </CardTitle>
                <CardDescription className="text-blue-200">
                  Agencies with authorized access to criminal records data
                </CardDescription>
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                    <Input
                      placeholder="Search agencies..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                    />
                  </div>
                  <Button className="bg-blue-500 hover:bg-blue-400 text-white">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/20">
                        <TableHead className="text-blue-200">Agency</TableHead>
                        <TableHead className="text-blue-200">Type</TableHead>
                        <TableHead className="text-blue-200">Access Level</TableHead>
                        <TableHead className="text-blue-200">Last Access</TableHead>
                        <TableHead className="text-blue-200">Status</TableHead>
                        <TableHead className="text-blue-200">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {authorizedAgencies.map((agency) => (
                        <TableRow key={agency.id} className="border-white/20 hover:bg-white/5">
                          <TableCell>
                            <div>
                              <div className="text-white font-medium">{agency.name}</div>
                              <div className="text-blue-300 text-sm">{agency.contact}</div>
                            </div>
                          </TableCell>
                          <TableCell className="text-white">{agency.type}</TableCell>
                          <TableCell>
                            <Badge className={`${getAccessLevelColor(agency.accessLevel)} text-white`}>
                              {agency.accessLevel}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-white">{agency.lastAccess}</TableCell>
                          <TableCell>
                            <Badge className="bg-green-500 text-white">{agency.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-blue-300 hover:text-white hover:bg-white/10"
                            >
                              <Eye className="h-4 w-4" />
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

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Access Levels */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Access Levels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div>
                    <div className="text-white font-medium">Level 1 - Full Access</div>
                    <div className="text-blue-200 text-sm">Complete criminal records</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div>
                    <div className="text-white font-medium">Level 2 - Limited Access</div>
                    <div className="text-blue-200 text-sm">Basic information only</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div>
                    <div className="text-white font-medium">Level 3 - Restricted</div>
                    <div className="text-blue-200 text-sm">Specific case access</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Data Requests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="border-l-2 border-blue-400 pl-3">
                  <div className="text-white font-medium">Immigration Service</div>
                  <div className="text-blue-200 text-sm">Background check request</div>
                  <div className="text-blue-300 text-xs">2 hours ago</div>
                </div>
                <div className="border-l-2 border-yellow-400 pl-3">
                  <div className="text-white font-medium">National Security</div>
                  <div className="text-blue-200 text-sm">Security clearance verification</div>
                  <div className="text-blue-300 text-xs">4 hours ago</div>
                </div>
                <div className="border-l-2 border-green-400 pl-3">
                  <div className="text-white font-medium">Attorney General</div>
                  <div className="text-blue-200 text-sm">Court case evidence</div>
                  <div className="text-blue-300 text-xs">1 day ago</div>
                </div>
              </CardContent>
            </Card>

            {/* Security Notice */}
            <Card className="bg-red-500/20 backdrop-blur-sm border-red-400/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lock className="h-5 w-5 text-red-400" />
                  Security Notice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-200 text-sm">
                  All data access is logged and monitored. Unauthorized access attempts will be reported to relevant
                  authorities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
