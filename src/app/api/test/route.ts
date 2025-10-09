import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Check if API key is configured
    if (!process.env.GOOGLE_API_KEY) {
      return NextResponse.json(
        {
          status: "error",
          message: "Google API key not configured",
        },
        { status: 503 }
      )
    }

    // Simple test with Gemini API
    const { GoogleGenerativeAI } = await import("@google/generative-ai")
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY)
    const model = genAI.getGenerativeModel({ model: "gemini-pro" })

    const result = await model.generateContent(
      'Say "API is working" in JSON format'
    )
    const response = await result.response
    const text = response.text()

    return NextResponse.json({
      status: "success",
      message: "ATS Resume Checker API is running",
      apiKey: process.env.GOOGLE_API_KEY ? "configured" : "missing",
      geminiTest: text,
    })
  } catch (error) {
    console.error("API test error:", error)
    return NextResponse.json(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error",
        apiKey: process.env.GOOGLE_API_KEY ? "configured" : "missing",
      },
      { status: 500 }
    )
  }
}
