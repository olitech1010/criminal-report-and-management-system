"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { UploadCloud } from "lucide-react"

export default function UploadEvidencePage() {
  const [photos, setPhotos] = useState<FileList | null>(null)
  const [videos, setVideos] = useState<FileList | null>(null)
  const [description, setDescription] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotos(e.target.files)
  }

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVideos(e.target.files)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // In a real application, you would send these files to a server-side endpoint
    // using FormData and fetch or a dedicated file upload library.
    // For demonstration, we'll just simulate an upload.

    console.log("Submitting evidence:", { photos, videos, description })

    await new Promise((resolve) => setTimeout(resolve, 2000)) // Simulate API call

    toast({
      title: "Evidence Submitted!",
      description: "Your photos and videos have been submitted successfully.",
      variant: "default",
    })

    // Reset form
    setPhotos(null)
    setVideos(null)
    setDescription("")
    setIsLoading(false)

    // You might want to clear the file inputs visually here as well
    const photoInput = document.getElementById("photos") as HTMLInputElement
    if (photoInput) photoInput.value = ""
    const videoInput = document.getElementById("videos") as HTMLInputElement
    if (videoInput) videoInput.value = ""
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <UploadCloud className="h-7 w-7" /> Upload Evidence
        </h1>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Submit Photo & Video Evidence</CardTitle>
            <CardDescription>
              Please upload any relevant photos or videos that can serve as evidence for a crime report.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="photos" className="mb-2 block">
                  Photos (Max 5, JPG/PNG)
                </Label>
                <Input
                  id="photos"
                  type="file"
                  accept="image/jpeg,image/png"
                  multiple
                  onChange={handlePhotoChange}
                  className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                {photos && photos.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-2">Selected: {photos.length} photo(s)</p>
                )}
              </div>
              <div>
                <Label htmlFor="videos" className="mb-2 block">
                  Videos (Max 2, MP4/MOV)
                </Label>
                <Input
                  id="videos"
                  type="file"
                  accept="video/mp4,video/quicktime"
                  multiple
                  onChange={handleVideoChange}
                  className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                {videos && videos.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-2">Selected: {videos.length} video(s)</p>
                )}
              </div>
              <div>
                <Label htmlFor="description" className="mb-2 block">
                  Description (Optional)
                </Label>
                <Textarea
                  id="description"
                  placeholder="Provide a brief description of the evidence..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Uploading..." : "Submit Evidence"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
