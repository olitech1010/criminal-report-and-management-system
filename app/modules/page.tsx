"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FileText,
  AlertTriangle,
  Shield,
  Users,
  Database,
  Search,
  Lock,
  MessageSquare,
  BarChart3,
  Globe,
} from "lucide-react"
import Link from "next/link"

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="container mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">ICRCRMS System Modules</h1>
          <p className="text-blue-200 text-lg">Integrated Criminal Records and Crime Reporting Management System</p>
        </div>

        {/* Core Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Criminal Records Management */}
          <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 backdrop-blur-sm border-yellow-400/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-white text-2xl">
                <Database className="h-8 w-8 text-yellow-400" />
                Criminal Records Management
              </CardTitle>
              <CardDescription className="text-blue-200 text-base">
                Comprehensive database system for managing criminal records and offender information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-lg">
                  <FileText className="h-6 w-6 text-yellow-400 mb-2" />
                  <h4 className="text-white font-semibold">Record Management</h4>
                  <p className="text-blue-200 text-sm">Create, update, and maintain criminal records</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <Search className="h-6 w-6 text-yellow-400 mb-2" />
                  <h4 className="text-white font-semibold">Advanced Search</h4>
                  <p className="text-blue-200 text-sm">Multi-criteria search and filtering</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/records">
                  <Button className="bg-yellow-500 hover:bg-yellow-400 text-blue-900">Access Records</Button>
                </Link>
                <Link href="/records/new">
                  <Button
                    variant="outline"
                    className="border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 bg-transparent"
                  >
                    Add New Record
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Crime Reporting System */}
          <Card className="bg-gradient-to-br from-gray-400/20 to-gray-500/20 backdrop-blur-sm border-gray-300/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-white text-2xl">
                <AlertTriangle className="h-8 w-8 text-gray-300" />
                Crime Reporting System
              </CardTitle>
              <CardDescription className="text-blue-200 text-base">
                Incident reporting, case management, and investigation tracking system
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-gray-300 mb-2" />
                  <h4 className="text-white font-semibold">Incident Reports</h4>
                  <p className="text-blue-200 text-sm">File and manage crime incident reports</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-gray-300 mb-2" />
                  <h4 className="text-white font-semibold">Case Tracking</h4>
                  <p className="text-blue-200 text-sm">Monitor investigation progress</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/reports">
                  <Button className="bg-gray-400 hover:bg-gray-300 text-blue-900">View Reports</Button>
                </Link>
                <Link href="/reports/new">
                  <Button
                    variant="outline"
                    className="border-gray-300 text-gray-300 hover:bg-gray-300/10 bg-transparent"
                  >
                    File Report
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Data Access for Authorities */}
          <Card className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 backdrop-blur-sm border-blue-400/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-white text-2xl">
                <Shield className="h-8 w-8 text-blue-400" />
                Data Access for Authorities
              </CardTitle>
              <CardDescription className="text-blue-200 text-base">
                Secure data sharing and access control for authorized personnel and agencies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-lg">
                  <Lock className="h-6 w-6 text-blue-400 mb-2" />
                  <h4 className="text-white font-semibold">Access Control</h4>
                  <p className="text-blue-200 text-sm">Role-based permissions and security</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <Users className="h-6 w-6 text-blue-400 mb-2" />
                  <h4 className="text-white font-semibold">Inter-Agency</h4>
                  <p className="text-blue-200 text-sm">Secure data sharing between agencies</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/authorities">
                  <Button className="bg-blue-500 hover:bg-blue-400 text-white">Authority Portal</Button>
                </Link>
                <Link href="/permissions">
                  <Button
                    variant="outline"
                    className="border-blue-400 text-blue-400 hover:bg-blue-400/10 bg-transparent"
                  >
                    Manage Access
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Public Engagement */}
          <Card className="bg-gradient-to-br from-white/20 to-gray-100/20 backdrop-blur-sm border-white/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-white text-2xl">
                <Globe className="h-8 w-8 text-white" />
                Public Engagement
              </CardTitle>
              <CardDescription className="text-blue-200 text-base">
                Community interaction, transparency initiatives, and public safety information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-lg">
                  <MessageSquare className="h-6 w-6 text-white mb-2" />
                  <h4 className="text-white font-semibold">Community Tips</h4>
                  <p className="text-blue-200 text-sm">Anonymous tip submission system</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-white mb-2" />
                  <h4 className="text-white font-semibold">Public Statistics</h4>
                  <p className="text-blue-200 text-sm">Crime statistics and safety reports</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/public">
                  <Button className="bg-white hover:bg-gray-100 text-blue-900">Public Portal</Button>
                </Link>
                <Link href="/tips">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                    Submit Tip
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Overview */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white text-xl">System Integration Overview</CardTitle>
            <CardDescription className="text-blue-200">
              All modules work together to provide a comprehensive crime management solution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <Badge className="bg-yellow-500 text-blue-900 mb-2">Records</Badge>
                <p className="text-blue-200 text-sm">Centralized criminal database</p>
              </div>
              <div className="text-center">
                <Badge className="bg-gray-400 text-blue-900 mb-2">Reporting</Badge>
                <p className="text-blue-200 text-sm">Incident management system</p>
              </div>
              <div className="text-center">
                <Badge className="bg-blue-500 text-white mb-2">Authority Access</Badge>
                <p className="text-blue-200 text-sm">Secure inter-agency sharing</p>
              </div>
              <div className="text-center">
                <Badge className="bg-white text-blue-900 mb-2">Public Portal</Badge>
                <p className="text-blue-200 text-sm">Community engagement</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
