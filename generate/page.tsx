"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { 
  Loader2, 
  Wand2, 
  Download, 
  Sparkles,
  Camera,
  Film,
  Palette,
  Box,
  PenTool,
  Hexagon,
  LayoutTemplate,
  AlertCircle
} from "lucide-react"

const styles = [
  { id: "realistic", name: "Realistic", icon: Camera, gradient: "from-amber-500 to-orange-600" },
  { id: "cinematic", name: "Cinematic", icon: Film, gradient: "from-blue-500 to-indigo-600" },
  { id: "anime", name: "Anime", icon: Sparkles, gradient: "from-pink-500 to-rose-600" },
  { id: "3d", name: "3D", icon: Box, gradient: "from-cyan-500 to-teal-600" },
  { id: "digital-art", name: "Digital Art", icon: Palette, gradient: "from-purple-500 to-violet-600" },
  { id: "logo", name: "Logo", icon: Hexagon, gradient: "from-emerald-500 to-green-600" },
  { id: "poster", name: "Poster", icon: LayoutTemplate, gradient: "from-red-500 to-pink-600" },
]

function GeneratorContent() {
  const [prompt, setPrompt] = useState("")
  const [selectedStyle, setSelectedStyle] = useState("realistic")
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState("")
  const [imageLoaded, setImageLoaded] = useState(false)
  const { user, isLoading, addGeneratedImage } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt")
      return
    }

    setError("")
    setIsGenerating(true)
    setGeneratedImage(null)
    setImageLoaded(false)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style: selectedStyle }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image")
      }

      setGeneratedImage(data.imageUrl)
      
      // Save to history
      addGeneratedImage({
        prompt,
        style: selectedStyle,
        imageUrl: data.imageUrl,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate image")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = async () => {
    if (!generatedImage) return

    try {
      const response = await fetch(generatedImage)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `chackmate-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch {
      setError("Failed to download image")
    }
  }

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

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <h1 className="mb-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Create Your Image
            </h1>
            <p className="text-muted-foreground">
              Describe what you want to see and choose your style
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Input Section */}
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="prompt" className="mb-2 block text-sm font-medium">
                          Your Prompt
                        </label>
                        <Textarea
                          id="prompt"
                          placeholder="A majestic lion standing on a cliff at sunset, golden light..."
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          className="min-h-[120px] resize-none"
                          disabled={isGenerating}
                        />
                      </div>

                      <div>
                        <label className="mb-3 block text-sm font-medium">
                          Choose Style
                        </label>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                          {styles.map((style) => {
                            const Icon = style.icon
                            return (
                              <button
                                key={style.id}
                                type="button"
                                onClick={() => setSelectedStyle(style.id)}
                                disabled={isGenerating}
                                className={`flex items-center gap-2 rounded-lg border-2 p-3 text-left transition-all ${
                                  selectedStyle === style.id
                                    ? "border-primary bg-primary/10"
                                    : "border-border hover:border-primary/50"
                                } disabled:cursor-not-allowed disabled:opacity-50`}
                              >
                                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gradient-to-br ${style.gradient}`}>
                                  <Icon className="h-4 w-4 text-white" />
                                </div>
                                <span className="text-sm font-medium">{style.name}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {error && (
                        <div className="flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          {error}
                        </div>
                      )}

                      <Button
                        onClick={handleGenerate}
                        disabled={isGenerating || !prompt.trim()}
                        className="w-full gap-2"
                        size="lg"
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Wand2 className="h-5 w-5" />
                            Generate Image
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Preview Section */}
              <div>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-square bg-muted/50">
                      {isGenerating ? (
                        <div className="flex h-full flex-col items-center justify-center gap-4">
                          <div className="relative">
                            <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                            <Sparkles className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-primary" />
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Creating your masterpiece...
                          </p>
                        </div>
                      ) : generatedImage ? (
                        <div className="relative h-full">
                          {!imageLoaded && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                          )}
                          <img
                            src={generatedImage || "/placeholder.svg"}
                            alt="Generated image"
                            className={`h-full w-full object-cover transition-opacity duration-300 ${
                              imageLoaded ? "opacity-100" : "opacity-0"
                            }`}
                            onLoad={() => setImageLoaded(true)}
                            crossOrigin="anonymous"
                          />
                        </div>
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                            <PenTool className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium">No image yet</p>
                            <p className="text-sm text-muted-foreground">
                              Enter a prompt and click generate
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    {generatedImage && imageLoaded && (
                      <div className="border-t border-border p-4">
                        <Button
                          onClick={handleDownload}
                          variant="outline"
                          className="w-full gap-2 bg-transparent"
                        >
                          <Download className="h-4 w-4" />
                          Download Image
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function GeneratePage() {
  return (
    <AuthProvider>
      <GeneratorContent />
    </AuthProvider>
  )
}
