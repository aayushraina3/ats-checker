export interface ATSMetricResult {
  id: string
  title: string
  category: string
  summary: string
  matchPercentage: number
  importance: "high" | "medium" | "low"
  suggestion: string
}

export interface ATSAnalysisResult {
  overallScore: number
  scoreBreakdown: {
    formatting: number
    keywords: number
    content: number
    structure: number
  }
  metrics: ATSMetricResult[]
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

export interface LLMResponse {
  overallScore: number
  scoreBreakdown: {
    formatting: number
    keywords: number
    content: number
    structure: number
  }
  metrics: ATSMetricResult[]
  estimatedATSRating: "Excellent" | "Good" | "Fair" | "Poor"
}
