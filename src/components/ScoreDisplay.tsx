"use client"

import React from "react"
import { ATSAnalysisResult } from "@/types"
import { cn } from "@/lib/utils"

interface ScoreDisplayProps {
  result: ATSAnalysisResult
  className?: string
}

export function ScoreDisplay({ result, className }: ScoreDisplayProps) {
  const scoreCategory = getScoreCategory(result.overallScore)

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 75) return "text-blue-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getProgressColor = (score: number) => {
    if (score >= 90) return "bg-green-500"
    if (score >= 75) return "bg-blue-500"
    if (score >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  return (
    <div className={cn("bg-white rounded-lg shadow-sm p-3 md:p-6", className)}>
      <div className="text-center mb-4 md:mb-6">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-2">
          ATS Compatibility Score
        </h2>
        <div
          className={cn(
            "text-4xl md:text-6xl font-bold mb-2",
            getScoreColor(result.overallScore),
          )}
        >
          {result.overallScore}%
        </div>
        <div
          className={cn(
            "text-base md:text-lg font-medium mb-1",
            scoreCategory.color,
          )}
        >
          {scoreCategory.category}
        </div>
        <p className="text-xs md:text-sm text-gray-600">
          {scoreCategory.description}
        </p>
      </div>

      {/* Overall Progress Bar */}
      <div className="mb-4 md:mb-6">
        <div className="flex justify-between text-xs md:text-sm text-gray-600 mb-2">
          <span>Overall Compatibility</span>
          <span>{result.overallScore}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={cn(
              "h-3 rounded-full transition-all duration-500 ease-out",
              getProgressColor(result.overallScore),
            )}
            style={{ width: `${result.overallScore}%` }}
          />
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="space-y-3 md:space-y-4">
        <h3 className="font-semibold text-sm md:text-base text-gray-900">
          Score Breakdown
        </h3>

        <div className="space-y-2 md:space-y-3">
          <div className="flex items-center justify-between text-xs md:text-sm">
            <span className="font-medium text-gray-700">Formatting</span>
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-16 md:w-24 bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    getProgressColor(result.scoreBreakdown.formatting),
                  )}
                  style={{ width: `${result.scoreBreakdown.formatting}%` }}
                />
              </div>
              <span
                className={cn(
                  "text-xs md:text-sm font-medium w-8 md:w-10 text-right",
                  getScoreColor(result.scoreBreakdown.formatting),
                )}
              >
                {result.scoreBreakdown.formatting}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs md:text-sm">
            <span className="font-medium text-gray-700">Keywords</span>
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-16 md:w-24 bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    getProgressColor(result.scoreBreakdown.keywords),
                  )}
                  style={{ width: `${result.scoreBreakdown.keywords}%` }}
                />
              </div>
              <span
                className={cn(
                  "text-xs md:text-sm font-medium w-8 md:w-10 text-right",
                  getScoreColor(result.scoreBreakdown.keywords),
                )}
              >
                {result.scoreBreakdown.keywords}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs md:text-sm">
            <span className="font-medium text-gray-700">Content</span>
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-16 md:w-24 bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    getProgressColor(result.scoreBreakdown.content),
                  )}
                  style={{ width: `${result.scoreBreakdown.content}%` }}
                />
              </div>
              <span
                className={cn(
                  "text-xs md:text-sm font-medium w-8 md:w-10 text-right",
                  getScoreColor(result.scoreBreakdown.content),
                )}
              >
                {result.scoreBreakdown.content}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs md:text-sm">
            <span className="font-medium text-gray-700">Structure</span>
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-16 md:w-24 bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    getProgressColor(result.scoreBreakdown.structure),
                  )}
                  style={{ width: `${result.scoreBreakdown.structure}%` }}
                />
              </div>
              <span
                className={cn(
                  "text-xs md:text-sm font-medium w-8 md:w-10 text-right",
                  getScoreColor(result.scoreBreakdown.structure),
                )}
              >
                {result.scoreBreakdown.structure}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function getScoreCategory(score: number): {
  category: "Excellent" | "Good" | "Fair" | "Poor"
  color: string
  description: string
} {
  if (score >= 90) {
    return {
      category: "Excellent",
      color: "text-green-600",
      description:
        "Your CV is highly aligned with this role for ATS filtering.",
    }
  }
  if (score >= 75) {
    return {
      category: "Good",
      color: "text-blue-600",
      description: "You are competitive, with a few improvements left.",
    }
  }
  if (score >= 60) {
    return {
      category: "Fair",
      color: "text-yellow-600",
      description: "The role fit is partial; targeted edits will help.",
    }
  }
  return {
    category: "Poor",
    color: "text-red-600",
    description: "Major changes are needed for this specific role.",
  }
}
