"use client"

import React from "react"
import { Lightbulb, TrendingUp, AlertCircle } from "lucide-react"
import { ATSAnalysisResult } from "@/types"
import { cn } from "@/lib/utils"

interface RecommendationsDisplayProps {
  result: ATSAnalysisResult
  className?: string
}

export function RecommendationsDisplay({
  result,
  className,
}: RecommendationsDisplayProps) {
  const strongestMetrics = [...result.metrics]
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 3)

  const weakestMetrics = [...result.metrics]
    .sort((a, b) => a.matchPercentage - b.matchPercentage)
    .slice(0, 3)

  return (
    <div className={cn("space-y-4 md:space-y-6", className)}>
      {/* Strengths */}
      {strongestMetrics.length > 0 && (
        <div className="bg-green-50 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-900">Top Matches</h3>
          </div>
          <ul className="space-y-2">
            {strongestMetrics.map((metric) => (
              <li key={metric.id} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-green-800">
                  <strong>{metric.title}:</strong> {metric.matchPercentage}%
                  match
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Weaknesses */}
      {weakestMetrics.length > 0 && (
        <div className="bg-red-50 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <h3 className="font-semibold text-red-900">
              Priority Improvements
            </h3>
          </div>
          <ul className="space-y-2">
            {weakestMetrics.map((metric, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-red-800">
                  <strong>{metric.title}:</strong> {metric.suggestion}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendations */}
      {weakestMetrics.length > 0 && (
        <div className="bg-blue-50 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Lightbulb className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-blue-900">Recommendations</h3>
          </div>
          <ul className="space-y-3">
            {weakestMetrics.map((metric, index) => (
              <li key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                  {index + 1}
                </div>
                <span className="text-blue-800">{metric.suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ATS Rating */}
      <div className="bg-white rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-3">
          Estimated ATS Rating
        </h3>
        <div className="flex items-center space-x-3">
          <div
            className={cn(
              "px-3 md:px-4 py-1 md:py-2 rounded-full font-medium text-sm md:text-base",
              result.estimatedATSRating === "Excellent" &&
                "bg-green-100 text-green-800",
              result.estimatedATSRating === "Good" &&
                "bg-blue-100 text-blue-800",
              result.estimatedATSRating === "Fair" &&
                "bg-yellow-100 text-yellow-800",
              result.estimatedATSRating === "Poor" && "bg-red-100 text-red-800",
            )}
          >
            {result.estimatedATSRating}
          </div>
          <span className="text-xs md:text-sm text-gray-600">
            {result.estimatedATSRating === "Excellent" &&
              "Your resume should perform very well in most ATS systems"}
            {result.estimatedATSRating === "Good" &&
              "Your resume should perform well in most ATS systems"}
            {result.estimatedATSRating === "Fair" &&
              "Your resume may face some challenges in ATS systems"}
            {result.estimatedATSRating === "Poor" &&
              "Your resume may struggle in most ATS systems"}
          </span>
        </div>
      </div>
    </div>
  )
}
