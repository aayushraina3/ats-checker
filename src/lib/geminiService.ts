import { GoogleGenerativeAI } from "@google/generative-ai"
import { GeminiResponse, ATSChecklistItem } from "@/types"

// Initialize the Gemini AI client
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "")

// Get the model - using gemini-pro which is more widely available
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" })

export class GeminiService {
  static async analyzeResume(resumeText: string): Promise<GeminiResponse> {
    try {
      const prompt = this.createAnalysisPrompt(resumeText)
      const result = await model.generateContent(prompt)
      const response = await result.response
      const text = response.text()

      // Extract JSON from the response
      const jsonResponse = this.extractJSON(text)

      // Validate and return the response
      return this.validateResponse(jsonResponse)
    } catch (error) {
      console.error("Error analyzing resume with Gemini:", error)
      throw new Error("Failed to analyze resume. Please try again.")
    }
  }

  private static createAnalysisPrompt(resumeText: string): string {
    return `
You are an expert ATS (Applicant Tracking System) analyzer. Analyze the following resume text and provide a comprehensive ATS compatibility assessment.

RESUME TEXT:
${resumeText}

Please provide your analysis in the following JSON format only (no additional text before or after):

{
  "overallScore": <number between 0-100>,
  "scoreBreakdown": {
    "formatting": <number between 0-100>,
    "keywords": <number between 0-100>,
    "content": <number between 0-100>,
    "structure": <number between 0-100>
  },
  "checklist": [
    {
      "id": "contact_info",
      "category": "Contact Information",
      "criterion": "Complete contact information (name, phone, email, location)",
      "passed": <boolean>,
      "importance": "high",
      "description": "ATS systems need clear contact information to process applications",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "professional_summary",
      "category": "Professional Summary",
      "criterion": "Professional summary or objective statement",
      "passed": <boolean>,
      "importance": "medium",
      "description": "A clear summary helps ATS understand your career focus",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "work_experience",
      "category": "Work Experience",
      "criterion": "Clear work experience with dates and job titles",
      "passed": <boolean>,
      "importance": "high",
      "description": "Work history must be clearly formatted for ATS parsing",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "education",
      "category": "Education",
      "criterion": "Education section with degrees and institutions",
      "passed": <boolean>,
      "importance": "high",
      "description": "Education information helps ATS categorize candidates",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "skills_section",
      "category": "Skills",
      "criterion": "Dedicated skills section with relevant keywords",
      "passed": <boolean>,
      "importance": "high",
      "description": "Skills section helps ATS match job requirements",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "keyword_optimization",
      "category": "Keywords",
      "criterion": "Industry-relevant keywords throughout the resume",
      "passed": <boolean>,
      "importance": "high",
      "description": "Keywords help ATS match your resume to job descriptions",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "formatting_consistency",
      "category": "Formatting",
      "criterion": "Consistent formatting and standard section headers",
      "passed": <boolean>,
      "importance": "medium",
      "description": "Consistent formatting helps ATS parse information correctly",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "file_format",
      "category": "File Format",
      "criterion": "ATS-friendly file format (PDF or DOCX)",
      "passed": true,
      "importance": "medium",
      "description": "PDF and DOCX formats are most compatible with ATS",
      "suggestion": ""
    },
    {
      "id": "length_appropriate",
      "category": "Length",
      "criterion": "Appropriate resume length (1-2 pages for most roles)",
      "passed": <boolean>,
      "importance": "low",
      "description": "Optimal length helps maintain recruiter attention",
      "suggestion": "<specific improvement suggestion if not passed>"
    },
    {
      "id": "achievements_quantified",
      "category": "Content Quality",
      "criterion": "Quantified achievements and accomplishments",
      "passed": <boolean>,
      "importance": "medium",
      "description": "Quantified achievements demonstrate impact",
      "suggestion": "<specific improvement suggestion if not passed>"
    }
  ],
  "generalRecommendations": [
    "<recommendation 1>",
    "<recommendation 2>",
    "<recommendation 3>"
  ],
  "strengths": [
    "<strength 1>",
    "<strength 2>",
    "<strength 3>"
  ],
  "weaknesses": [
    "<weakness 1>",
    "<weakness 2>",
    "<weakness 3>"
  ],
  "estimatedATSRating": "<Excellent|Good|Fair|Poor>"
}

Analyze the resume thoroughly and provide specific, actionable feedback. Base your scoring on how well the resume would perform in actual ATS systems.
`
  }

  private static extractJSON(text: string): unknown {
    try {
      // First, try to parse the entire response as JSON
      return JSON.parse(text)
    } catch {
      // If that fails, try to extract JSON from the text
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        try {
          return JSON.parse(jsonMatch[0])
        } catch {
          // If extraction fails, try to clean the text
          const cleanedText = text
            .replace(/^```json\s*/, "")
            .replace(/\s*```$/, "")
            .replace(/^```\s*/, "")
            .replace(/\s*```$/, "")
            .trim()

          return JSON.parse(cleanedText)
        }
      }

      throw new Error("No valid JSON found in response")
    }
  }

  private static validateResponse(response: unknown): GeminiResponse {
    // Basic validation of the response structure
    if (!response || typeof response !== "object") {
      throw new Error("Invalid response format")
    }

    // Cast to any for property access with proper validation
    const data = response as Record<string, unknown>

    // Ensure required fields exist with defaults
    const validated: GeminiResponse = {
      overallScore: Math.max(
        0,
        Math.min(100, (data.overallScore as number) || 0)
      ),
      scoreBreakdown: {
        formatting: Math.max(
          0,
          Math.min(
            100,
            ((data.scoreBreakdown as Record<string, unknown>)
              ?.formatting as number) || 0
          )
        ),
        keywords: Math.max(
          0,
          Math.min(
            100,
            ((data.scoreBreakdown as Record<string, unknown>)
              ?.keywords as number) || 0
          )
        ),
        content: Math.max(
          0,
          Math.min(
            100,
            ((data.scoreBreakdown as Record<string, unknown>)
              ?.content as number) || 0
          )
        ),
        structure: Math.max(
          0,
          Math.min(
            100,
            ((data.scoreBreakdown as Record<string, unknown>)
              ?.structure as number) || 0
          )
        ),
      },
      checklist: Array.isArray(data.checklist)
        ? (data.checklist as ATSChecklistItem[])
        : [],
      generalRecommendations: Array.isArray(data.generalRecommendations)
        ? (data.generalRecommendations as string[])
        : [],
      strengths: Array.isArray(data.strengths)
        ? (data.strengths as string[])
        : [],
      weaknesses: Array.isArray(data.weaknesses)
        ? (data.weaknesses as string[])
        : [],
      estimatedATSRating: ["Excellent", "Good", "Fair", "Poor"].includes(
        data.estimatedATSRating as string
      )
        ? (data.estimatedATSRating as "Excellent" | "Good" | "Fair" | "Poor")
        : "Fair",
    }

    return validated
  }
}
