import { NextRequest, NextResponse } from "next/server"
import { GeminiService } from "@/lib/geminiService"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText, fileName } = body

    if (!resumeText) {
      return NextResponse.json(
        { error: "No resume text provided" },
        { status: 400 }
      )
    }

    if (typeof resumeText !== "string") {
      return NextResponse.json(
        { error: "Invalid resume text format" },
        { status: 400 }
      )
    }

    // Validate API key
    if (!process.env.GOOGLE_API_KEY) {
      console.error("Google API key not configured")
      return NextResponse.json(
        { error: "Service temporarily unavailable. Please try again later." },
        { status: 503 }
      )
    }

    // Validate text length (basic check)
    if (resumeText.trim().length < 100) {
      return NextResponse.json(
        {
          error:
            "The resume text is too short. Please ensure your resume contains sufficient content.",
        },
        { status: 400 }
      )
    }

    // Log for debugging (remove in production)
    console.log(
      `Processing resume: ${fileName || "unknown"}, text length: ${
        resumeText.length
      }`
    )

    // Analyze with Gemini AI
    const analysis = await GeminiService.analyzeResume(resumeText)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Error processing resume:", error)

    // Return appropriate error message based on error type
    let errorMessage =
      "An unexpected error occurred while analyzing your resume."
    let statusCode = 500

    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        errorMessage = "Service configuration error. Please try again later."
        statusCode = 503
      } else if (
        error.message.includes("quota") ||
        error.message.includes("rate limit")
      ) {
        errorMessage =
          "Service is temporarily busy. Please try again in a few moments."
        statusCode = 429
      } else if (
        error.message.includes("network") ||
        error.message.includes("timeout")
      ) {
        errorMessage =
          "Network error. Please check your connection and try again."
        statusCode = 502
      } else {
        errorMessage = error.message
      }
    }

    return NextResponse.json({ error: errorMessage }, { status: statusCode })
  }
}

export async function GET() {
  return NextResponse.json(
    { message: "ATS Resume Analyzer API is running" },
    { status: 200 }
  )
}
