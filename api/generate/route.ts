import { NextResponse } from "next/server"

// Free image generation using Pollinations.ai
export async function POST(request: Request) {
  try {
    const { prompt, style } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    // Enhance prompt with style
    const stylePrompts: Record<string, string> = {
      realistic: "ultra realistic, photorealistic, 8k, detailed, professional photography",
      cinematic: "cinematic lighting, movie scene, dramatic, film grain, anamorphic",
      anime: "anime style, manga, japanese animation, vibrant colors, cel shaded",
      "3d": "3D render, octane render, unreal engine, volumetric lighting, detailed textures",
      "digital-art": "digital art, concept art, artstation trending, vibrant, detailed illustration",
      logo: "minimal logo design, vector art, clean lines, professional branding, simple",
      poster: "movie poster style, dramatic composition, bold typography area, cinematic",
    }

    const enhancedPrompt = `${prompt}, ${stylePrompts[style] || stylePrompts.realistic}`
    
    // Using Pollinations.ai for free image generation
    const encodedPrompt = encodeURIComponent(enhancedPrompt)
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&seed=${Date.now()}`

    return NextResponse.json({ 
      imageUrl,
      prompt: enhancedPrompt,
    })
  } catch (error) {
    console.error("Image generation error:", error)
    return NextResponse.json(
      { error: "Failed to generate image" },
      { status: 500 }
    )
  }
}
