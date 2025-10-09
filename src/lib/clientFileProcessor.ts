"use client"

import * as mammoth from "mammoth"

export async function extractTextFromFileClientSide(
  file: File
): Promise<string> {
  try {
    if (file.type === "application/pdf") {
      return await extractTextFromPDFClientSide(file)
    } else if (
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.type === "application/msword"
    ) {
      return await extractTextFromDOCXClientSide(file)
    } else {
      throw new Error("Unsupported file type")
    }
  } catch (error) {
    console.error("Error extracting text from file:", error)
    throw new Error("Failed to extract text from file")
  }
}

async function extractTextFromPDFClientSide(file: File): Promise<string> {
  try {
    // Dynamic import for client-side only
    const pdfjs = await import("pdfjs-dist")

    // Try local worker first, with CDN fallbacks
    const workerSources = [
      "/pdf.worker.min.mjs", // Local worker (preferred)
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.worker.min.mjs", // CDN fallback
      "https://unpkg.com/pdfjs-dist@4.0.379/build/pdf.worker.min.mjs", // Alternative CDN
    ]

    // Set worker source (will try others if this fails)
    pdfjs.GlobalWorkerOptions.workerSrc = workerSources[0]

    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise

    let fullText = ""

    // Extract text from each page
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const textContent = await page.getTextContent()
      const pageText = textContent.items
        .map((item) => (item as { str?: string }).str || "")
        .join(" ")
      fullText += pageText + "\n"
    }

    return fullText.trim()
  } catch (error) {
    console.error("Error parsing PDF:", error)

    // Provide more helpful error message
    if (error instanceof Error) {
      if (error.message.includes("fetch") || error.message.includes("worker")) {
        throw new Error(
          "Failed to load PDF processing library. Please check your internet connection and try again."
        )
      }
      if (error.message.includes("Invalid PDF")) {
        throw new Error(
          "Invalid PDF file. Please ensure the file is not corrupted."
        )
      }
      if (error.message.includes("password")) {
        throw new Error(
          "Password-protected PDFs are not supported. Please remove the password and try again."
        )
      }
    }

    throw new Error(
      "Failed to extract text from PDF file. Please ensure the PDF contains selectable text and is not an image-only document."
    )
  }
}

async function extractTextFromDOCXClientSide(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.extractRawText({ arrayBuffer })
    return result.value
  } catch (error) {
    console.error("Error parsing DOCX:", error)
    throw new Error(
      "Failed to extract text from Word document. Please ensure the file is not corrupted."
    )
  }
}
