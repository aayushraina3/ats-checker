import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    status: "success",
    message: "ATS Resume Checker API is running",
    llmProvider: "Puter (client-side)",
    note: "LLM calls happen in the browser with Puter.js, so this endpoint only checks server health.",
  })
}
