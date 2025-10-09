"use client"

import React from "react"
import { CheckCircle, XCircle } from "lucide-react"
import { ATSChecklistItem } from "@/types"
import { cn } from "@/lib/utils"

interface ChecklistDisplayProps {
  checklist: ATSChecklistItem[]
  className?: string
}

export function ChecklistDisplay({
  checklist,
  className,
}: ChecklistDisplayProps) {
  const getImportanceText = (importance: "high" | "medium" | "low") => {
    switch (importance) {
      case "high":
        return "High Priority"
      case "medium":
        return "Medium Priority"
      case "low":
        return "Low Priority"
    }
  }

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

  const groupedChecklist = checklist.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, ATSChecklistItem[]>)

  return (
    <div className={cn("bg-white rounded-lg border shadow-sm p-6", className)}>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        ATS Compatibility Checklist
      </h2>

      <div className="space-y-6">
        {Object.entries(groupedChecklist).map(([category, items]) => (
          <div key={category} className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg text-gray-800 mb-4">
              {category}
            </h3>

            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start space-x-3 p-3 rounded-lg border bg-gray-50"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {item.passed ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4
                        className={cn(
                          "font-medium",
                          item.passed ? "text-gray-900" : "text-red-900"
                        )}
                      >
                        {item.criterion}
                      </h4>
                      <span
                        className={cn(
                          "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
                          getImportanceBadgeColor(item.importance)
                        )}
                      >
                        {getImportanceText(item.importance)}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mb-2">
                      {item.description}
                    </p>

                    {!item.passed && item.suggestion && (
                      <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
                        <p className="text-sm text-blue-800">
                          <strong>Suggestion:</strong> {item.suggestion}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-700">Checklist Summary</span>
          <div className="flex space-x-4 text-sm">
            <span className="flex items-center space-x-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>
                {checklist.filter((item) => item.passed).length} Passed
              </span>
            </span>
            <span className="flex items-center space-x-1">
              <XCircle className="w-4 h-4 text-red-500" />
              <span>
                {checklist.filter((item) => !item.passed).length} Failed
              </span>
            </span>
          </div>
        </div>

        <div className="mt-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-500"
              style={{
                width: `${
                  (checklist.filter((item) => item.passed).length /
                    checklist.length) *
                  100
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
