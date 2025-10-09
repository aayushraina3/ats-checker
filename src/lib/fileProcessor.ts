import * as mammoth from "mammoth"
import { UploadedFile } from "@/types"

// Server-side file processing (DOCX only)
// PDF processing is now handled client-side
export async function extractTextFromFile(file: File): Promise<string> {
  try {
    if (file.type === "application/pdf") {
      throw new Error(
        "PDF processing must be done on the client side. This function should not be called for PDFs."
      )
    } else if (
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.type === "application/msword"
    ) {
      return await extractTextFromDOCX(file)
    } else {
      throw new Error("Unsupported file type")
    }
  } catch (error) {
    console.error("Error extracting text from file:", error)
    throw new Error("Failed to extract text from file")
  }
}

async function extractTextFromDOCX(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.extractRawText({ arrayBuffer })
    return result.value
  } catch (error) {
    console.error("Error parsing DOCX:", error)
    throw new Error("Failed to extract text from Word document")
  }
}

export function getFileType(file: File): "pdf" | "docx" {
  if (file.type === "application/pdf") {
    return "pdf"
  } else {
    return "docx"
  }
}

export async function processUploadedFile(file: File): Promise<UploadedFile> {
  const content = await extractTextFromFile(file)
  const type = getFileType(file)

  return {
    file,
    content,
    type,
  }
}
