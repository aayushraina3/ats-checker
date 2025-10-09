export interface ATSChecklistItem {
  id: string
  category: string
  criterion: string
  passed: boolean
  importance: "high" | "medium" | "low"
  description: string
  suggestion?: string
}

export interface ATSAnalysisResult {
  overallScore: number
  scoreBreakdown: {
    formatting: number
    keywords: number
    content: number
    structure: number
  }
  checklist: ATSChecklistItem[]
  generalRecommendations: string[]
  strengths: string[]
  weaknesses: string[]
  estimatedATSRating: "Excellent" | "Good" | "Fair" | "Poor"
}

export interface UploadedFile {
  file: File
  content: string
  type: "pdf" | "docx"
}

export interface ProcessingState {
  isProcessing: boolean
  stage: "uploading" | "extracting" | "analyzing" | "complete" | "error"
  progress: number
  message: string
}

export interface GeminiResponse {
  overallScore: number
  scoreBreakdown: {
    formatting: number
    keywords: number
    content: number
    structure: number
  }
  checklist: ATSChecklistItem[]
  generalRecommendations: string[]
  strengths: string[]
  weaknesses: string[]
  estimatedATSRating: "Excellent" | "Good" | "Fair" | "Poor"
}
