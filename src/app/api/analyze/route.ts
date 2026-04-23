import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText, jobDescription } = body

    if (!resumeText || !jobDescription) {
      return NextResponse.json(
        { error: "Both resume text and job description are required" },
        { status: 400 },
      )
    }

    if (typeof resumeText !== "string" || typeof jobDescription !== "string") {
      return NextResponse.json(
        { error: "Invalid input format" },
        { status: 400 },
      )
    }

    if (resumeText.trim().length < 100) {
      return NextResponse.json(
        {
          error:
            "The resume text is too short. Please ensure your resume contains sufficient content.",
        },
        { status: 400 },
      )
    }

    if (jobDescription.trim().length < 80) {
      return NextResponse.json(
        {
          error:
            "The job description is too short. Please include responsibilities and required skills.",
        },
        { status: 400 },
      )
    }

    if (resumeText.length > 20000 || jobDescription.length > 15000) {
      return NextResponse.json(
        {
          error:
            "Input too large. Please shorten the resume or job description before analyzing.",
        },
        { status: 413 },
      )
    }

    return NextResponse.json(
      {
        error:
          "Server-side analysis is disabled. Use the homepage workflow with Puter API integration.",
      },
      { status: 410 },
    )
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid request payload."
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

export async function GET() {
  return NextResponse.json(
    { message: "ATS Resume Analyzer API is running" },
    { status: 200 },
  )
}
