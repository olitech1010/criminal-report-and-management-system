"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Shield, Menu, Home, Users, FileText, AlertTriangle, BarChart3, Settings, LogOut } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { NotificationDropdown } from "@/components/notifications/notification-dropdown"
import Image from "next/image"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [user, setUser] = useState<any | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      router.push("/auth/signin")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/auth/signin")
  }

  if (!user) {
    return (
      <div className="min-h-screen navy-gradient flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  const getNavigationItems = (role: string) => {
    const baseItems = [{ href: "/dashboard", label: "Dashboard", icon: Home }]

    switch (role) {
      case "admin":
        return [
          ...baseItems,
          { href: "/criminal-records", label: "Criminal Records", icon: FileText },
          { href: "/crime-reports", label: "Crime Reports", icon: AlertTriangle },
          { href: "/officers", label: "Officers", icon: Users },
          { href: "/analytics", label: "Analytics", icon: BarChart3 },
          { href: "/settings", label: "Settings", icon: Settings },
        ]
      case "officer":
        return [
          ...baseItems,
          { href: "/criminal-records", label: "Criminal Records", icon: FileText },
          { href: "/crime-reports", label: "Crime Reports", icon: AlertTriangle },
          { href: "/analytics", label: "Analytics", icon: BarChart3 },
        ]
      case "public":
        return [...baseItems, { href: "/report-crime", label: "Report Crime", icon: AlertTriangle }]
      default:
        return baseItems
    }
  }

  const navigationItems = getNavigationItems(user.role)

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-600"
      case "officer":
        return "bg-blue-600"
      case "public":
        return "bg-green-600"
      default:
        return "bg-gray-600"
    }
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-blue-900">
      <div className="p-6 border-b border-blue-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 relative">
            <Image
              src="/images/logo.jpeg"
              alt="ICRCRMS Logo"
              width={40}
              height={40}
              className="rounded-lg object-cover"
            />
          </div>
          <div>
            <span className="text-lg font-bold text-white">ICRCRMS</span>
            <p className="text-xs text-blue-200">Ghana Police Service</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  pathname === item.href
                    ? "bg-yellow-400 text-blue-900 font-semibold"
                    : "text-blue-100 hover:bg-blue-800 hover:text-white"
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-blue-900 border-b border-blue-800 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-blue-800">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <div className="hidden lg:flex items-center gap-3">
              <div className="w-10 h-10 relative">
                <Image
                  src="/images/logo.jpeg"
                  alt="ICRCRMS Logo"
                  width={40}
                  height={40}
                  className="rounded-lg object-cover"
                />
              </div>
              <div>
                <span className="text-lg font-bold text-white">ICRCRMS</span>
                <p className="text-xs text-blue-200">Ghana Police Service</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationDropdown />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" alt={user.name} />
                    <AvatarFallback className={`${getRoleColor(user.role)} text-white`}>
                      {user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    <Badge className={`${getRoleColor(user.role)} text-white w-fit`}>{user.role.toUpperCase()}</Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="flex items-center">
                    <Shield className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings" className="flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 min-h-[calc(100vh-73px)]">
          <SidebarContent />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
