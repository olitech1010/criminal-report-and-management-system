"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { FileText, AlertTriangle, Users, BarChart3, Settings } from "lucide-react"

export default function HomePage() {
  const [user, setUser] = useState<any | null>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)
      // Redirect public users directly to the /public page
      if (parsedUser.role === "public") {
        router.push("/public")
      }
    } else {
      router.push("/auth/signin")
    }
  }, [router])

  if (!user || user.role === "public") {
    // If user is null (loading) or public (redirected), show loading or nothing
    return (
      <div className="min-h-screen navy-gradient flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  const isAdmin = user.role === "admin"
  const isOfficer = user.role === "officer"

  return (
    <DashboardLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user.name}!</h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" /> Criminal Records
              </CardTitle>
              <CardDescription>Manage and view criminal records.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/criminal-records">
                <Button className="w-full">Go to Records</Button>
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" /> Crime Reports
              </CardTitle>
              <CardDescription>Review and manage submitted crime reports.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/crime-reports">
                <Button className="w-full">View Reports</Button>
              </Link>
            </CardContent>
          </Card>
          {isAdmin && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" /> Officers Management
                </CardTitle>
                <CardDescription>Add, edit, or remove police officers.</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/officers">
                  <Button className="w-full">Manage Officers</Button>
                </Link>
              </CardContent>
            </Card>
          )}
          {(isAdmin || isOfficer) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" /> Analytics & Reports
                </CardTitle>
                <CardDescription>View crime trends and operational insights.</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/analytics">
                  <Button className="w-full">View Analytics</Button>
                </Link>
              </CardContent>
            </Card>
          )}
          {isAdmin && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" /> System Settings
                </CardTitle>
                <CardDescription>Configure system parameters and user roles.</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/settings">
                  <Button className="w-full">Go to Settings</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
