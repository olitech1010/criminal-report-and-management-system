"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Lock } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

export default function SignIn() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [userType, setUserType] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  // Demo credentials for different user types
  const demoCredentials = {
    admin: { email: "admin@police.gov.gh", password: "admin123", name: "System Administrator", role: "admin" },
    officer: { email: "officer@police.gov.gh", password: "officer123", name: "Police Officer", role: "officer" },
    public: { email: "citizen@gmail.com", password: "public123", name: "Public User", role: "public" },
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate authentication
    setTimeout(() => {
      const credentials = demoCredentials[userType as keyof typeof demoCredentials]
      if (credentials && email === credentials.email && password === credentials.password) {
        // Store user info in localStorage for demo
        localStorage.setItem("user", JSON.stringify(credentials))
        toast({
          title: "Sign in successful",
          description: `Welcome back, ${credentials.name}!`,
        })
        router.push("/dashboard")
      } else {
        toast({
          title: "Sign in failed",
          description: "Invalid credentials. Please try again.",
          variant: "destructive",
        })
      }
      setIsLoading(false)
    }, 1000)
  }

  const fillDemoCredentials = (type: string) => {
    const credentials = demoCredentials[type as keyof typeof demoCredentials]
    if (credentials) {
      setEmail(credentials.email)
      setPassword(credentials.password)
      setUserType(type)
    }
  }

  return (
    <div className="min-h-screen navy-gradient flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 relative">
              <Image
                src="/images/logo.jpeg"
                alt="ICRCRMS Logo"
                width={64}
                height={64}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-blue-900">ICRCRMS</CardTitle>
          <CardDescription className="text-gray-600">
            Criminal Records Management System - Ghana Police Service
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="userType" className="text-blue-900">
                User Type
              </Label>
              <Select value={userType} onValueChange={setUserType}>
                <SelectTrigger className="border-blue-200 focus:border-blue-500">
                  <SelectValue placeholder="Select user type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">System Administrator</SelectItem>
                  <SelectItem value="officer">Police Officer</SelectItem>
                  <SelectItem value="public">Public User</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-blue-900">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-blue-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-blue-900">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-blue-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 space-y-3">
            <div className="text-center text-gray-600 text-sm font-medium">Demo Credentials:</div>
            <div className="grid grid-cols-1 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => fillDemoCredentials("admin")}
                className="border-yellow-400/50 text-yellow-600 hover:bg-yellow-50 text-xs"
              >
                Admin Demo
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fillDemoCredentials("officer")}
                className="border-blue-400/50 text-blue-600 hover:bg-blue-50 text-xs"
              >
                Officer Demo
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fillDemoCredentials("public")}
                className="border-gray-400/50 text-gray-600 hover:bg-gray-50 text-xs"
              >
                Public Demo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
