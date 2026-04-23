"use client"

import React from "react"
import { TrendingUp, Wrench } from "lucide-react"
import { ATSMetricResult } from "@/types"
import { cn } from "@/lib/utils"

interface ChecklistDisplayProps {
  metrics: ATSMetricResult[]
  className?: string
}

export function ChecklistDisplay({
  metrics,
  className,
}: ChecklistDisplayProps) {
  const getImportanceText = (importance: "high" | "medium" | "low") =>
    importance === "high"
      ? "High Impact"
      : importance === "medium"
        ? "Medium Impact"
        : "Low Impact"

  const getImportanceBadgeColor = (importance: "high" | "medium" | "low") => {
    switch (importance) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-blue-100 text-blue-800"
    }
  }

  const groupedMetrics = metrics.reduce(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    },
    {} as Record<string, ATSMetricResult[]>,
  )

  return (
    <div className={cn("bg-white rounded-lg shadow-sm p-3 md:p-6", className)}>
      <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
        Metric-by-Metric Match
      </h2>

      <div className="space-y-4 md:space-y-6">
        {Object.entries(groupedMetrics).map(([category, items]) => (
          <div key={category} className="rounded-lg p-2 md:p-4">
            <h3 className="font-semibold text-base md:text-lg text-gray-800 mb-2 md:mb-4">
              {category}
            </h3>

            <div className="space-y-2 md:space-y-3">
              {items.map((item) => (
                <div key={item.id} className="p-2 md:p-3 rounded-lg bg-gray-50">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 md:gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-1 md:mb-2 gap-1 md:gap-4">
                        <h4 className="font-medium text-sm md:text-base text-gray-900">
                          {item.title}
                        </h4>
                        <span
                          className={cn(
                            "inline-flex items-center px-2 py-0.5 md:py-1 rounded-full text-xs font-medium whitespace-nowrap",
                            getImportanceBadgeColor(item.importance),
                          )}
                        >
                          {getImportanceText(item.importance)}
                        </span>
                      </div>

                      <p className="text-xs md:text-sm text-gray-600 mb-2">
                        {item.summary}
                      </p>

                      <div className="mb-2 md:mb-3">
                        <div className="flex justify-between text-xs md:text-sm text-gray-600 mb-1">
                          <span>Match</span>
                          <span className="font-semibold text-gray-900">
                            {item.matchPercentage}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={cn(
                              "h-2 rounded-full transition-all duration-500",
                              item.matchPercentage >= 85
                                ? "bg-green-500"
                                : item.matchPercentage >= 70
                                  ? "bg-blue-500"
                                  : item.matchPercentage >= 50
                                    ? "bg-yellow-500"
                                    : "bg-red-500",
                            )}
                            style={{ width: `${item.matchPercentage}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-1 md:mt-2 p-1.5 md:p-2 bg-blue-50 rounded flex items-start gap-1.5 md:gap-2">
                        <Wrench className="w-3 md:w-4 h-3 md:h-4 text-blue-700 mt-0.5 flex-shrink-0" />
                        <p className="text-xs md:text-sm text-blue-800">
                          <strong>Suggestion:</strong> {item.suggestion}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 md:mt-6 p-2 md:p-4 bg-gray-50 rounded-lg">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-0">
          <span className="font-medium text-sm md:text-base text-gray-700">
            Metrics Summary
          </span>
          <div className="flex space-x-3 md:space-x-4 text-xs md:text-sm">
            <span className="flex items-center space-x-1">
              <TrendingUp className="w-3 md:w-4 h-3 md:h-4 text-green-500" />
              <span>
                {metrics.filter((item) => item.matchPercentage >= 75).length}{" "}
                Strong
              </span>
            </span>
            <span>{metrics.length} Total</span>
          </div>
        </div>

        <div className="mt-1 md:mt-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-500"
              style={{
                width: `${
                  metrics.length
                    ? Math.round(
                        metrics.reduce(
                          (total, metric) => total + metric.matchPercentage,
                          0,
                        ) / metrics.length,
                      )
                    : 0
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
