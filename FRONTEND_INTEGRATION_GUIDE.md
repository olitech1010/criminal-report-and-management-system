# Frontend Integration Guide

## Overview

This guide outlines the steps to integrate the existing frontend components with the backend API. The current frontend uses mock data, which needs to be replaced with real API calls to create a fully functional application.

## Prerequisites

- Backend API implemented according to the Backend Implementation Guide
- NextAuth.js configured for authentication
- Prisma ORM set up with the database

## Implementation Steps

### 1. API Client Setup

Create a reusable API client to handle all API requests:

```typescript
// lib/api-client.ts
import axios from 'axios';
import { toast } from '@/components/ui/use-toast';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with non-2xx status
      if (error.response.status === 401) {
        // Redirect to login page if unauthorized
        window.location.href = '/auth/signin';
      } else if (error.response.data?.message) {
        // Show error message from API
        toast({
          title: "Error",
          description: error.response.data.message,
          variant: "destructive",
        });
      }
    } else if (error.request) {
      // Request was made but no response received
      toast({
        title: "Network Error",
        description: "Unable to connect to the server. Please check your internet connection.",
        variant: "destructive",
      });
    } else {
      // Something happened in setting up the request
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

### 2. Authentication Integration

Update the sign-in page to use NextAuth.js:

```typescript
// app/auth/signin/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
// ... other imports

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("admin");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const result = await signIn("credentials", {
        email,
        password,
        userType,
        redirect: false,
      });
      
      if (result?.error) {
        toast({
          title: "Authentication Error",
          description: "Invalid credentials. Please try again.",
          variant: "destructive",
        });
      } else {
        // Redirect to dashboard
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ... rest of the component
}
```

Create a session provider to make authentication state available throughout the app:

```typescript
// app/providers.tsx
"use client";

import { SessionProvider } from "next-auth/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
```

Update the root layout to use the session provider:

```typescript
// app/layout.tsx
import { Providers } from "./providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

Create a protected route component:

```typescript
// components/protected-route.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ 
  children,
  allowedRoles = ["admin", "officer", "investigator", "analyst"],
}: { 
  children: React.ReactNode;
  allowedRoles?: string[];
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  useEffect(() => {
    if (status === "loading") return;
    
    if (!session) {
      router.push("/auth/signin");
    } else if (allowedRoles.length > 0 && !allowedRoles.includes(session.user.role)) {
      router.push("/dashboard");
    }
  }, [session, status, router, allowedRoles]);
  
  if (status === "loading") {
    return <div>Loading...</div>;
  }
  
  if (!session) {
    return null;
  }
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(session.user.role)) {
    return null;
  }
  
  return <>{children}</>;
}
```

Update the dashboard layout to use the protected route:

```typescript
// app/dashboard-layout.tsx
import ProtectedRoute from "@/components/protected-route";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      {/* Existing dashboard layout */}
      {children}
    </ProtectedRoute>
  );
}
```

### 3. Criminal Records Page Integration

Update the criminal records page to use the API:

```typescript
// app/criminal-records/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import DashboardLayout from "../dashboard-layout";
import apiClient from "@/lib/api-client";
// ... other imports

export default function CriminalRecordsPage() {
  const [criminalRecords, setCriminalRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  
  const router = useRouter();

  const fetchCriminalRecords = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get("/criminal-records", {
        params: {
          search: searchTerm,
          status: statusFilter !== "all" ? statusFilter : undefined,
          page: pagination.page,
          limit: pagination.limit,
        },
      });
      
      setCriminalRecords(response.data.records);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Error fetching criminal records:", error);
      toast({
        title: "Error",
        description: "Failed to load criminal records.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchCriminalRecords();
  }, [searchTerm, statusFilter, pagination.page]);

  const handleAddRecord = async (recordData) => {
    try {
      await apiClient.post("/criminal-records", recordData);
      toast({
        title: "Success",
        description: "Criminal record added successfully.",
      });
      setIsAddModalOpen(false);
      fetchCriminalRecords();
    } catch (error) {
      console.error("Error adding criminal record:", error);
      toast({
        title: "Error",
        description: "Failed to add criminal record.",
        variant: "destructive",
      });
    }
  };

  const handleViewRecord = (record) => {
    setSelectedRecord(record);
    setIsViewModalOpen(true);
  };

  const handleEditRecord = (record) => {
    router.push(`/criminal-records/edit/${record.id}`);
  };

  const handleDeleteRecord = async (recordId) => {
    if (confirm("Are you sure you want to delete this record?")) {
      try {
        await apiClient.delete(`/criminal-records/${recordId}`);
        toast({
          title: "Success",
          description: "Criminal record deleted successfully.",
        });
        fetchCriminalRecords();
      } catch (error) {
        console.error("Error deleting criminal record:", error);
        toast({
          title: "Error",
          description: "Failed to delete criminal record.",
          variant: "destructive",
        });
      }
    }
  };

  // ... rest of the component
}
```

### 4. Add Criminal Record Modal Integration

Update the add criminal record modal to use the API:

```typescript
// components/add-criminal-record-modal.tsx
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function AddCriminalRecordModal({
  isOpen,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "male",
    nationality: "",
    address: "",
    identification_number: "",
    identification_type: "national_id",
    phone_number: "",
    email: "",
    offenses: [{
      offense_type: "",
      offense_date: "",
      offense_location: "",
      offense_details: "",
      severity: "moderate",
      status: "pending",
      sentence: "",
    }],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOffenseChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedOffenses = [...prev.offenses];
      updatedOffenses[index] = {
        ...updatedOffenses[index],
        [field]: value,
      };
      return {
        ...prev,
        offenses: updatedOffenses,
      };
    });
  };

  const addOffense = () => {
    setFormData((prev) => ({
      ...prev,
      offenses: [
        ...prev.offenses,
        {
          offense_type: "",
          offense_date: "",
          offense_location: "",
          offense_details: "",
          severity: "moderate",
          status: "pending",
          sentence: "",
        },
      ],
    }));
  };

  const removeOffense = (index) => {
    setFormData((prev) => ({
      ...prev,
      offenses: prev.offenses.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Criminal Record</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Personal Information */}
            <div className="space-y-2">
              <Label htmlFor="first_name">First Name *</Label>
              <Input
                id="first_name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last_name">Last Name *</Label>
              <Input
                id="last_name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date_of_birth">Date of Birth *</Label>
              <Input
                id="date_of_birth"
                name="date_of_birth"
                type="date"
                value={formData.date_of_birth}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select
                name="gender"
                value={formData.gender}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, gender: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality *</Label>
              <Input
                id="nationality"
                name="nationality"
                value={formData.nationality}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="identification_type">ID Type</Label>
              <Select
                name="identification_type"
                value={formData.identification_type}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, identification_type: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select ID type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="national_id">National ID</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                  <SelectItem value="drivers_license">Driver's License</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="identification_number">ID Number</Label>
              <Input
                id="identification_number"
                name="identification_number"
                value={formData.identification_number}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone_number">Phone Number</Label>
              <Input
                id="phone_number"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Offenses */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Offenses</h3>
              <Button type="button" variant="outline" onClick={addOffense}>
                Add Offense
              </Button>
            </div>

            {formData.offenses.map((offense, index) => (
              <div key={index} className="border p-4 rounded-md space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Offense {index + 1}</h4>
                  {formData.offenses.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => removeOffense(index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Offense Type *</Label>
                    <Input
                      value={offense.offense_type}
                      onChange={(e) =>
                        handleOffenseChange(index, "offense_type", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Offense Date *</Label>
                    <Input
                      type="date"
                      value={offense.offense_date}
                      onChange={(e) =>
                        handleOffenseChange(index, "offense_date", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Location *</Label>
                    <Input
                      value={offense.offense_location}
                      onChange={(e) =>
                        handleOffenseChange(index, "offense_location", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Severity</Label>
                    <Select
                      value={offense.severity}
                      onValueChange={(value) =>
                        handleOffenseChange(index, "severity", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minor">Minor</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="major">Major</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select
                      value={offense.status}
                      onValueChange={(value) =>
                        handleOffenseChange(index, "status", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Sentence</Label>
                    <Input
                      value={offense.sentence}
                      onChange={(e) =>
                        handleOffenseChange(index, "sentence", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Details *</Label>
                    <Textarea
                      value={offense.offense_details}
                      onChange={(e) =>
                        handleOffenseChange(index, "offense_details", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save Record</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

### 5. Public Crime Reporting Integration

Update the public crime reporting page to use the API:

```typescript
// app/public-report/page.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, AlertTriangle, Phone, Shield, Clock } from "lucide-react";
import apiClient from "@/lib/api-client";

export default function PublicReportPage() {
  const [formData, setFormData] = useState({
    incident_type: "",
    incident_date: new Date().toISOString().split("T")[0],
    incident_location: "",
    incident_details: "",
    reporter_name: "",
    reporter_contact: "",
    reporter_email: "",
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getLocation = () => {
    setIsGettingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          // Reverse geocoding would be ideal here, but for now just use coordinates
          setFormData((prev) => ({
            ...prev,
            incident_location: `Lat: ${latitude.toFixed(6)}, Long: ${longitude.toFixed(6)}`,
          }));
          setIsGettingLocation(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          toast({
            title: "Location Error",
            description: "Unable to get your location. Please enter it manually.",
            variant: "destructive",
          });
          setIsGettingLocation(false);
        }
      );
    } else {
      toast({
        title: "Location Not Supported",
        description: "Geolocation is not supported by your browser. Please enter location manually.",
        variant: "destructive",
      });
      setIsGettingLocation(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Add header to indicate this is a public submission
      const response = await apiClient.post("/crime-reports", formData, {
        headers: {
          "x-public-submission": "true",
        },
      });
      
      setSubmissionResult({
        caseNumber: response.data.caseNumber,
        routedStation: determinePoliceStation(formData.incident_location),
        priority: response.data.priority,
        status: response.data.status,
      });
      
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error submitting report:", error);
      toast({
        title: "Submission Error",
        description: "Failed to submit your report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to determine police station based on location
  const determinePoliceStation = (location) => {
    // This would ideally use a geolocation service to find the nearest station
    // For now, use a simple mock implementation
    if (location.toLowerCase().includes("accra")) {
      return "Accra Central Police Station";
    } else if (location.toLowerCase().includes("kumasi")) {
      return "Kumasi Central Police Station";
    } else if (location.toLowerCase().includes("tamale")) {
      return "Tamale Police Station";
    } else {
      return "Ghana Police Headquarters";
    }
  };

  // ... rest of the component
}
```

### 6. Analytics Dashboard Integration

Update the analytics dashboard to use the API:

```typescript
// app/analytics/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import DashboardLayout from "../dashboard-layout";
import apiClient from "@/lib/api-client";

// Dynamic imports for charts
const CrimeTrendsChart = dynamic(() => import("@/components/charts/crime-trends-chart"), {
  ssr: false,
  loading: () => <div className="h-80 flex items-center justify-center">Loading chart...</div>,
});

const CrimeDistributionChart = dynamic(() => import("@/components/charts/crime-distribution-chart"), {
  ssr: false,
  loading: () => <div className="h-80 flex items-center justify-center">Loading chart...</div>,
});

const RegionalPerformanceChart = dynamic(() => import("@/components/charts/regional-performance-chart"), {
  ssr: false,
  loading: () => <div className="h-80 flex items-center justify-center">Loading chart...</div>,
});

const OperationalEfficiencyChart = dynamic(() => import("@/components/charts/operational-efficiency-chart"), {
  ssr: false,
  loading: () => <div className="h-80 flex items-center justify-center">Loading chart...</div>,
});

export default function AnalyticsPage() {
  const [dashboardData, setDashboardData] = useState({
    totalCases: 0,
    resolvedCases: 0,
    avgResponseTime: 0,
    budgetUtilization: 0,
  });
  
  const [crimeTrends, setCrimeTrends] = useState([]);
  const [crimeDistribution, setCrimeDistribution] = useState([]);
  const [regionalData, setRegionalData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get("/analytics/dashboard");
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCrimeTrends = async () => {
    try {
      const response = await apiClient.get("/analytics/crime-trends");
      setCrimeTrends(response.data);
    } catch (error) {
      console.error("Error fetching crime trends:", error);
      // Fallback to mock data if API fails
      setCrimeTrends([
        { month: "Jan", reported: 65, resolved: 40 },
        { month: "Feb", reported: 59, resolved: 38 },
        { month: "Mar", reported: 80, resolved: 45 },
        { month: "Apr", reported: 81, resolved: 56 },
        { month: "May", reported: 56, resolved: 38 },
        { month: "Jun", reported: 55, resolved: 45 },
        { month: "Jul", reported: 40, resolved: 30 },
      ]);
    }
  };

  const fetchCrimeDistribution = async () => {
    try {
      const response = await apiClient.get("/analytics/crime-distribution");
      setCrimeDistribution(response.data);
    } catch (error) {
      console.error("Error fetching crime distribution:", error);
      // Fallback to mock data if API fails
      setCrimeDistribution([
        { name: "Theft", value: 35 },
        { name: "Assault", value: 25 },
        { name: "Fraud", value: 15 },
        { name: "Burglary", value: 10 },
        { name: "Other", value: 15 },
      ]);
    }
  };

  const fetchRegionalData = async () => {
    try {
      const response = await apiClient.get("/analytics/regional-data");
      setRegionalData(response.data);
    } catch (error) {
      console.error("Error fetching regional data:", error);
      // Fallback to mock data if API fails
      setRegionalData([
        { region: "Greater Accra", cases: 120, resolved: 80, officers: 45 },
        { region: "Ashanti", cases: 100, resolved: 65, officers: 40 },
        { region: "Northern", cases: 60, resolved: 35, officers: 25 },
        { region: "Western", cases: 50, resolved: 30, officers: 20 },
        { region: "Eastern", cases: 45, resolved: 25, officers: 18 },
      ]);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchCrimeTrends();
    fetchCrimeDistribution();
    fetchRegionalData();
  }, []);

  // ... rest of the component
}
```

### 7. Map Integration

Update the map page to use the API:

```typescript
// app/map/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Layers, Filter } from "lucide-react";
import DashboardLayout from "../dashboard-layout";
import dynamic from "next/dynamic";
import { toast } from "@/components/ui/use-toast";
import apiClient from "@/lib/api-client";

// Import map component dynamically to avoid SSR issues
const MapComponent = dynamic(() => import("@/components/map-component"), {
  ssr: false,
  loading: () => <div className="h-[600px] flex items-center justify-center">Loading map...</div>,
});

export default function MapPage() {
  const [crimeLocations, setCrimeLocations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState({
    severity: ["high", "medium", "low"],
    type: ["theft", "assault", "burglary", "fraud", "other"],
    timeframe: "all",
  });

  const fetchCrimeLocations = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get("/map/crime-locations", {
        params: activeFilters,
      });
      setCrimeLocations(response.data);
    } catch (error) {
      console.error("Error fetching crime locations:", error);
      toast({
        title: "Error",
        description: "Failed to load crime location data.",
        variant: "destructive",
      });
      // Fallback to mock data if API fails
      setCrimeLocations([
        { id: 1, lat: 5.6037, lng: -0.1870, title: "Theft", description: "Mobile phone theft", severity: "medium" },
        { id: 2, lat: 5.6057, lng: -0.1699, title: "Assault", description: "Physical altercation", severity: "high" },
        { id: 3, lat: 5.5913, lng: -0.1733, title: "Burglary", description: "Home invasion", severity: "high" },
        { id: 4, lat: 5.5800, lng: -0.2034, title: "Fraud", description: "Credit card scam", severity: "low" },
        { id: 5, lat: 5.6219, lng: -0.1733, title: "Theft", description: "Vehicle theft", severity: "medium" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCrimeLocations();
  }, [activeFilters]);

  const toggleSeverityFilter = (severity) => {
    setActiveFilters((prev) => {
      const severityFilters = [...prev.severity];
      if (severityFilters.includes(severity)) {
        return {
          ...prev,
          severity: severityFilters.filter((s) => s !== severity),
        };
      } else {
        return {
          ...prev,
          severity: [...severityFilters, severity],
        };
      }
    });
  };

  const toggleTypeFilter = (type) => {
    setActiveFilters((prev) => {
      const typeFilters = [...prev.type];
      if (typeFilters.includes(type)) {
        return {
          ...prev,
          type: typeFilters.filter((t) => t !== type),
        };
      } else {
        return {
          ...prev,
          type: [...typeFilters, type],
        };
      }
    });
  };

  const setTimeframeFilter = (timeframe) => {
    setActiveFilters((prev) => ({
      ...prev,
      timeframe,
    }));
  };

  // ... rest of the component
}
```

### 8. Create Map Component

Create a map component using Mapbox or Leaflet:

```typescript
// components/map-component.tsx
"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

// Set your Mapbox access token
mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "your-mapbox-token";

export default function MapComponent({ crimeLocations }) {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (map.current) return; // Initialize map only once

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [-0.1870, 5.6037], // Default to Accra, Ghana
      zoom: 12,
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl());

    // Clean up on unmount
    return () => map.current.remove();
  }, []);

  // Add markers when crimeLocations change
  useEffect(() => {
    if (!map.current || !crimeLocations.length) return;

    // Wait for map to load before adding markers
    map.current.on("load", () => {
      // Remove existing markers
      const markers = document.getElementsByClassName("mapboxgl-marker");
      while (markers[0]) {
        markers[0].parentNode.removeChild(markers[0]);
      }

      // Add new markers
      crimeLocations.forEach((location) => {
        // Create marker element
        const el = document.createElement("div");
        el.className = "marker";
        el.style.width = "20px";
        el.style.height = "20px";
        el.style.borderRadius = "50%";
        
        // Set color based on severity
        if (location.severity === "high") {
          el.style.backgroundColor = "#ef4444";
        } else if (location.severity === "medium") {
          el.style.backgroundColor = "#f97316";
        } else {
          el.style.backgroundColor = "#eab308";
        }
        
        el.style.border = "2px solid white";

        // Create popup
        const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
          `<h3>${location.title}</h3><p>${location.description}</p>`
        );

        // Add marker to map
        new mapboxgl.Marker(el)
          .setLngLat([location.lng, location.lat])
          .setPopup(popup)
          .addTo(map.current);
      });

      // Fit map to markers if there are any
      if (crimeLocations.length > 0) {
        const bounds = new mapboxgl.LngLatBounds();
        crimeLocations.forEach((location) => {
          bounds.extend([location.lng, location.lat]);
        });
        map.current.fitBounds(bounds, { padding: 50 });
      }
    });
  }, [crimeLocations]);

  return <div ref={mapContainer} className="h-[600px] w-full rounded-md" />;
}
```

## Conclusion

This guide provides a comprehensive approach to integrating the frontend components with the backend API. By following these steps, you can transform the current prototype into a fully functional application with real data persistence and user authentication.

The integration focuses on the core components of the system:

1. Authentication with NextAuth.js
2. API client setup for consistent data fetching
3. Criminal records management
4. Public crime reporting
5. Analytics dashboard
6. Map visualization

After implementing these integrations, the application will be able to:

- Authenticate users with proper role-based access control
- Store and retrieve data from the database
- Create, read, update, and delete criminal records
- Submit and track crime reports
- Visualize crime data through charts and maps

Additional features like file uploads for evidence, real-time notifications, and advanced search can be implemented following similar patterns once the core functionality is in place.