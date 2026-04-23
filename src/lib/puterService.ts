import { ATSMetricResult, LLMResponse } from "@/types"

interface PuterChatOptions {
  model?: string
}

interface PuterClient {
  ai: {
    chat: (
      prompt: string,
      options?: PuterChatOptions,
    ) => Promise<unknown> | unknown
  }
}

declare global {
  interface Window {
    puter?: PuterClient
  }
}

export class PuterService {
  static async analyzeResume(
    resumeText: string,
    jobDescription: string,
  ): Promise<LLMResponse> {
    this.assertClientEnvironment()

    if (!window.puter?.ai?.chat) {
      throw new Error(
        "Puter is not ready yet. Please wait a second and try again.",
      )
    }

    const normalizedResume = this.normalizeInput(resumeText, 16000)
    const normalizedJobDescription = this.normalizeInput(jobDescription, 12000)

    const prompt = this.createAnalysisPrompt(
      normalizedResume,
      normalizedJobDescription,
    )

    const response = await this.chatWithCompatibilityFallback(prompt)

    const responseText = this.extractResponseText(response)
    const jsonResponse = this.extractJSON(responseText)
    return this.validateResponse(jsonResponse)
  }

  private static assertClientEnvironment() {
    if (typeof window === "undefined") {
      throw new Error("Puter analysis is only available in the browser.")
    }
  }

  private static normalizeInput(content: string, maxLength: number): string {
    return content.replace(/\s+/g, " ").trim().slice(0, maxLength)
  }

  private static async chatWithCompatibilityFallback(prompt: string) {
    try {
      return await window.puter!.ai.chat(prompt, {
        model: "gpt-5-nano",
      })
    } catch (error) {
      const message =
        error instanceof Error ? error.message.toLowerCase() : "unknown"

      if (
        message.includes("unsupported value") ||
        message.includes("does not support") ||
        message.includes("delegate")
      ) {
        // Fallback for delegates that reject model options for specific providers.
        return window.puter!.ai.chat(prompt)
      }

      throw error
    }
  }

  private static createAnalysisPrompt(
    resumeText: string,
    jobDescription: string,
  ): string {
    return `You are an ATS optimization expert.
Analyze the RESUME against the JOB DESCRIPTION and output JSON only.
No markdown. No prose.

JOB DESCRIPTION:
${jobDescription}

RESUME:
${resumeText}

Response schema:
{
  "overallScore": number,
  "scoreBreakdown": {
    "formatting": number,
    "keywords": number,
    "content": number,
    "structure": number
  },
  "metrics": [
    {
      "id": "keyword_alignment",
      "title": "Keyword Alignment",
      "category": "Relevance",
      "summary": "short evidence-based explanation",
      "matchPercentage": number,
      "importance": "high",
      "suggestion": "specific fix tied to JD"
    }
  ],
  "estimatedATSRating": "Excellent"
}

Rules:
- Create exactly 8 metrics covering: keyword alignment, skill coverage, experience relevance, achievement impact, role-specific tooling, formatting readiness, structure clarity, and education/certification fit.
- Every metric needs a score from 0 to 100.
- Every metric must include a suggestion. If the score is >= 85, suggestion should start with "Keep:" and tell what to preserve.
- Suggestions must be specific to the provided job description.
- estimatedATSRating must be one of: Excellent, Good, Fair, Poor.`
  }

  private static extractResponseText(response: unknown): string {
    if (typeof response === "string") {
      return response
    }

    if (!response || typeof response !== "object") {
      throw new Error("Invalid response from Puter API")
    }

    const data = response as Record<string, unknown>

    if (typeof data.text === "string") {
      return data.text
    }

    const message = data.message as Record<string, unknown> | undefined
    const content = message?.content

    if (Array.isArray(content)) {
      const text = content
        .map((part) => {
          if (!part || typeof part !== "object") return ""
          const textPart = (part as Record<string, unknown>).text
          return typeof textPart === "string" ? textPart : ""
        })
        .join("")
        .trim()

      if (text) {
        return text
      }
    }

    if (typeof content === "string") {
      return content
    }

    throw new Error("Could not read Puter response content")
  }

  private static extractJSON(text: string): unknown {
    const cleanedText = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim()

    try {
      return JSON.parse(cleanedText)
    } catch {
      const jsonMatch = cleanedText.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error("No valid JSON found in Puter response")
      }
      return JSON.parse(jsonMatch[0])
    }
  }

  private static validateResponse(response: unknown): LLMResponse {
    if (!response || typeof response !== "object") {
      throw new Error("Invalid analysis response format")
    }

    const data = response as Record<string, unknown>
    const metrics = Array.isArray(data.metrics)
      ? data.metrics.map((item, index) => this.validateMetric(item, index))
      : []

    const overallScore = this.toPercentage(data.overallScore)
    const scoreBreakdown = data.scoreBreakdown as
      | Record<string, unknown>
      | undefined

    return {
      overallScore,
      scoreBreakdown: {
        formatting: this.toPercentage(scoreBreakdown?.formatting),
        keywords: this.toPercentage(scoreBreakdown?.keywords),
        content: this.toPercentage(scoreBreakdown?.content),
        structure: this.toPercentage(scoreBreakdown?.structure),
      },
      metrics,
      estimatedATSRating: this.normalizeRating(
        data.estimatedATSRating,
        overallScore,
      ),
    }
  }

  private static validateMetric(item: unknown, index: number): ATSMetricResult {
    const data = (item ?? {}) as Record<string, unknown>
    const score = this.toPercentage(data.matchPercentage)

    return {
      id:
        typeof data.id === "string" && data.id.trim()
          ? data.id
          : `metric_${index + 1}`,
      title:
        typeof data.title === "string" && data.title.trim()
          ? data.title
          : `Metric ${index + 1}`,
      category:
        typeof data.category === "string" && data.category.trim()
          ? data.category
          : "General",
      summary:
        typeof data.summary === "string" && data.summary.trim()
          ? data.summary
          : "No summary provided.",
      matchPercentage: score,
      importance: this.normalizeImportance(data.importance),
      suggestion:
        typeof data.suggestion === "string" && data.suggestion.trim()
          ? data.suggestion
          : score >= 85
            ? "Keep: Maintain this strength for ATS relevance."
            : "Add role-specific evidence to improve this metric.",
    }
  }

  private static toPercentage(value: unknown): number {
    const parsed = typeof value === "number" ? value : Number(value)
    if (!Number.isFinite(parsed)) return 0
    return Math.max(0, Math.min(100, Math.round(parsed)))
  }

  private static normalizeImportance(
    value: unknown,
  ): "high" | "medium" | "low" {
    if (value === "high" || value === "medium" || value === "low") {
      return value
    }
    return "medium"
  }

  private static normalizeRating(
    value: unknown,
    overallScore: number,
  ): "Excellent" | "Good" | "Fair" | "Poor" {
    if (
      value === "Excellent" ||
      value === "Good" ||
      value === "Fair" ||
      value === "Poor"
    ) {
      return value
    }

    if (overallScore >= 85) return "Excellent"
    if (overallScore >= 70) return "Good"
    if (overallScore >= 50) return "Fair"
    return "Poor"
  }
}
