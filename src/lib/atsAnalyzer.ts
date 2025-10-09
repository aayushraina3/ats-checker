import { GeminiService } from "./geminiService"
import { processUploadedFile } from "./fileProcessor"
import { ATSAnalysisResult, UploadedFile } from "@/types"

export class ATSAnalyzer {
  static async analyzeResumeFile(file: File): Promise<ATSAnalysisResult> {
    try {
      // Process the uploaded file
      const uploadedFile: UploadedFile = await processUploadedFile(file)

      // Analyze with Gemini AI
      const geminiResult = await GeminiService.analyzeResume(
        uploadedFile.content
      )

      // Convert to our internal format
      const analysisResult: ATSAnalysisResult = {
        overallScore: geminiResult.overallScore,
        scoreBreakdown: geminiResult.scoreBreakdown,
        checklist: geminiResult.checklist,
        generalRecommendations: geminiResult.generalRecommendations,
        strengths: geminiResult.strengths,
        weaknesses: geminiResult.weaknesses,
        estimatedATSRating: geminiResult.estimatedATSRating,
      }

      return analysisResult
    } catch (error) {
      console.error("Error in ATS analysis:", error)
      throw new Error("Failed to analyze resume. Please try again.")
    }
  }

  static getATSCriteria(): Array<{
    id: string
    category: string
    criterion: string
    importance: "high" | "medium" | "low"
    description: string
  }> {
    return [
      {
        id: "contact_info",
        category: "Contact Information",
        criterion:
          "Complete contact information (name, phone, email, location)",
        importance: "high",
        description:
          "ATS systems need clear contact information to process applications",
      },
      {
        id: "professional_summary",
        category: "Professional Summary",
        criterion: "Professional summary or objective statement",
        importance: "medium",
        description: "A clear summary helps ATS understand your career focus",
      },
      {
        id: "work_experience",
        category: "Work Experience",
        criterion: "Clear work experience with dates and job titles",
        importance: "high",
        description: "Work history must be clearly formatted for ATS parsing",
      },
      {
        id: "education",
        category: "Education",
        criterion: "Education section with degrees and institutions",
        importance: "high",
        description: "Education information helps ATS categorize candidates",
      },
      {
        id: "skills_section",
        category: "Skills",
        criterion: "Dedicated skills section with relevant keywords",
        importance: "high",
        description: "Skills section helps ATS match job requirements",
      },
      {
        id: "keyword_optimization",
        category: "Keywords",
        criterion: "Industry-relevant keywords throughout the resume",
        importance: "high",
        description: "Keywords help ATS match your resume to job descriptions",
      },
      {
        id: "formatting_consistency",
        category: "Formatting",
        criterion: "Consistent formatting and standard section headers",
        importance: "medium",
        description:
          "Consistent formatting helps ATS parse information correctly",
      },
      {
        id: "file_format",
        category: "File Format",
        criterion: "ATS-friendly file format (PDF or DOCX)",
        importance: "medium",
        description: "PDF and DOCX formats are most compatible with ATS",
      },
      {
        id: "length_appropriate",
        category: "Length",
        criterion: "Appropriate resume length (1-2 pages for most roles)",
        importance: "low",
        description: "Optimal length helps maintain recruiter attention",
      },
      {
        id: "achievements_quantified",
        category: "Content Quality",
        criterion: "Quantified achievements and accomplishments",
        importance: "medium",
        description: "Quantified achievements demonstrate impact",
      },
    ]
  }

  static getScoreCategory(score: number): {
    category: "Excellent" | "Good" | "Fair" | "Poor"
    color: string
    description: string
  } {
    if (score >= 90) {
      return {
        category: "Excellent",
        color: "text-green-600",
        description: "Your resume is highly optimized for ATS systems",
      }
    } else if (score >= 75) {
      return {
        category: "Good",
        color: "text-blue-600",
        description:
          "Your resume has good ATS compatibility with room for improvement",
      }
    } else if (score >= 60) {
      return {
        category: "Fair",
        color: "text-yellow-600",
        description:
          "Your resume needs several improvements for better ATS compatibility",
      }
    } else {
      return {
        category: "Poor",
        color: "text-red-600",
        description:
          "Your resume requires significant optimization for ATS systems",
      }
    }
  }
}
