"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AuthProvider, useAuth, type GeneratedImage } from "@/lib/auth-context"
import { 
  Loader2, 
  ImageIcon, 
  Clock, 
  Download, 
  Wand2,
  User,
  Calendar,
  Sparkles,
  X
} from "lucide-react"

function ImageModal({ 
  image, 
  onClose 
}: { 
  image: GeneratedImage | null
  onClose: () => void 
}) {
  if (!image) return null

  const handleDownload = async () => {
    try {
      const response = await fetch(image.imageUrl)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `chackmate-${image.id}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Failed to download:", error)
    }
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="relative max-h-[90vh] max-w-4xl w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
        >
          <X className="h-5 w-5" />
        </button>
        
        <div className="max-h-[70vh] overflow-hidden">
          <img
            src={image.imageUrl || "/placeholder.svg"}
            alt={image.prompt}
            className="h-full w-full object-contain"
            crossOrigin="anonymous"
          />
        </div>
        
        <div className="border-t border-border p-4 space-y-3">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Prompt</p>
            <p className="text-sm">{image.prompt}</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary capitalize">
                {image.style}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(image.createdAt).toLocaleDateString()}
              </span>
            </div>
            <Button onClick={handleDownload} size="sm" variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Download
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function DashboardContent() {
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null)
  const { user, isLoading, generatedImages } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  const styleColors: Record<string, string> = {
    realistic: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    cinematic: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    anime: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    "3d": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    "digital-art": "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    logo: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    poster: "bg-red-500/10 text-red-600 dark:text-red-400",
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground">
                View your generated images and prompt history
              </p>
            </div>
            <Button asChild className="gap-2">
              <Link href="/generate">
                <Wand2 className="h-4 w-4" />
                Generate New Image
              </Link>
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Welcome back</p>
                  <p className="font-semibold">{user.name}</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <ImageIcon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Images</p>
                  <p className="text-2xl font-bold">{generatedImages.length}</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Favorite Style</p>
                  <p className="font-semibold capitalize">
                    {generatedImages.length > 0
                      ? Object.entries(
                          generatedImages.reduce((acc, img) => {
                            acc[img.style] = (acc[img.style] || 0) + 1
                            return acc
                          }, {} as Record<string, number>)
                        ).sort((a, b) => b[1] - a[1])[0]?.[0] || "None"
                      : "None"}
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="font-semibold">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="gallery" className="space-y-6">
            <TabsList>
              <TabsTrigger value="gallery" className="gap-2">
                <ImageIcon className="h-4 w-4" />
                Gallery
              </TabsTrigger>
              <TabsTrigger value="history" className="gap-2">
                <Clock className="h-4 w-4" />
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="gallery">
              {generatedImages.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {generatedImages.map((image) => (
                    <Card 
                      key={image.id} 
                      className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-lg"
                      onClick={() => setSelectedImage(image)}
                    >
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={image.imageUrl || "/placeholder.svg"}
                          alt={image.prompt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          crossOrigin="anonymous"
                        />
                      </div>
                      <CardContent className="p-3">
                        <p className="line-clamp-2 text-sm">{image.prompt}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${styleColors[image.style] || "bg-muted text-muted-foreground"}`}>
                            {image.style}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(image.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="mb-2 font-semibold">No images yet</h3>
                    <p className="mb-6 text-center text-sm text-muted-foreground">
                      Start creating amazing AI-generated images
                    </p>
                    <Button asChild>
                      <Link href="/generate">Generate Your First Image</Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="history">
              {generatedImages.length > 0 ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Prompt History</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {generatedImages.map((image) => (
                      <div
                        key={image.id}
                        className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 cursor-pointer"
                        onClick={() => setSelectedImage(image)}
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                          <img
                            src={image.imageUrl || "/placeholder.svg"}
                            alt={image.prompt}
                            className="h-full w-full object-cover"
                            crossOrigin="anonymous"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm">{image.prompt}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${styleColors[image.style] || "bg-muted text-muted-foreground"}`}>
                              {image.style}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {new Date(image.createdAt).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                      <Clock className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="mb-2 font-semibold">No history yet</h3>
                    <p className="mb-6 text-center text-sm text-muted-foreground">
                      Your prompt history will appear here
                    </p>
                    <Button asChild>
                      <Link href="/generate">Start Generating</Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />

      {/* Image Modal */}
      <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <AuthProvider>
      <DashboardContent />
    </AuthProvider>
  )
}
