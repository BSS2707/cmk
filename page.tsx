"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { Sparkles, Wand2, Download, ImageIcon, Palette, Zap, Shield } from "lucide-react"

function HeroSection() {
  const { user } = useAuth()

  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-[300px] w-[400px] rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-2 text-sm backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>AI-Powered Image Generation</span>
          </div>

          <h1 className="mb-6 font-serif text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Transform Your Ideas Into{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Stunning Images
            </span>
          </h1>

          <p className="mb-10 text-lg text-muted-foreground text-pretty sm:text-xl">
            Create beautiful AI-generated images with multiple artistic styles. 
            From realistic photos to anime art, bring your imagination to life.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="h-12 gap-2 rounded-full px-8 text-base">
              <Link href={user ? "/generate" : "/signup"}>
                <Wand2 className="h-5 w-5" />
                Start Creating
              </Link>
            </Button>
            {!user && (
              <Button asChild variant="outline" size="lg" className="h-12 rounded-full px-8 text-base bg-transparent">
                <Link href="/login">
                  Log in to Your Account
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function StylesShowcase() {
  const styles = [
    { name: "Realistic", gradient: "from-amber-500 to-orange-600" },
    { name: "Cinematic", gradient: "from-blue-500 to-indigo-600" },
    { name: "Anime", gradient: "from-pink-500 to-rose-600" },
    { name: "3D", gradient: "from-cyan-500 to-teal-600" },
    { name: "Digital Art", gradient: "from-purple-500 to-violet-600" },
    { name: "Logo", gradient: "from-emerald-500 to-green-600" },
    { name: "Poster", gradient: "from-red-500 to-pink-600" },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Multiple Art Styles
          </h2>
          <p className="text-muted-foreground">
            Choose from a variety of styles to match your creative vision
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {styles.map((style) => (
            <div
              key={style.name}
              className={`rounded-full bg-gradient-to-r ${style.gradient} px-6 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-105`}
            >
              {style.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    {
      icon: Wand2,
      title: "AI-Powered Generation",
      description: "Advanced AI models create stunning images from your text descriptions",
    },
    {
      icon: Palette,
      title: "Multiple Styles",
      description: "Choose from 7 unique artistic styles to match your vision",
    },
    {
      icon: Zap,
      title: "Fast Generation",
      description: "Get your images in seconds with our optimized pipeline",
    },
    {
      icon: Download,
      title: "Easy Downloads",
      description: "Download your creations in high-quality PNG or JPG format",
    },
    {
      icon: ImageIcon,
      title: "Image Gallery",
      description: "Access all your generated images in your personal dashboard",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your prompts and images are securely stored and private",
    },
  ]

  return (
    <section className="border-t border-border/50 bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need
          </h2>
          <p className="text-muted-foreground">
            Powerful features to bring your creative ideas to life
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PageContent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StylesShowcase />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  )
}

export default function HomePage() {
  return (
    <AuthProvider>
      <PageContent />
    </AuthProvider>
  )
}
