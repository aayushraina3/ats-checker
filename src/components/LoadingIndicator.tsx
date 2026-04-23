"use client"

import React from "react"
import { Loader2, FileText, Brain, CheckCircle } from "lucide-react"
import { ProcessingState } from "@/types"
import { cn } from "@/lib/utils"

interface LoadingIndicatorProps {
  state: ProcessingState
  className?: string
}

export function LoadingIndicator({ state, className }: LoadingIndicatorProps) {
  const getStageIcon = (stage: ProcessingState["stage"]) => {
    switch (stage) {
      case "uploading":
        return <FileText className="w-5 md:w-6 h-5 md:h-6" />
      case "extracting":
        return <FileText className="w-5 md:w-6 h-5 md:h-6" />
      case "analyzing":
        return <Brain className="w-5 md:w-6 h-5 md:h-6" />
      case "complete":
        return <CheckCircle className="w-5 md:w-6 h-5 md:h-6 text-green-500" />
      default:
        return <Loader2 className="w-5 md:w-6 h-5 md:h-6 animate-spin" />
    }
  }

  const getStageText = (stage: ProcessingState["stage"]) => {
    switch (stage) {
      case "uploading":
        return "Uploading resume..."
      case "extracting":
        return "Extracting text from resume..."
      case "analyzing":
        return "Analyzing ATS compatibility..."
      case "complete":
        return "Analysis complete!"
      case "error":
        return "Error occurred during processing"
      default:
        return "Processing..."
    }
  }

  if (
    !state.isProcessing &&
    state.stage !== "complete" &&
    state.stage !== "error"
  ) {
    return null
  }

  return (
    <div className={cn("w-full max-w-md mx-auto", className)}>
      <div className="bg-white rounded-lg shadow-sm p-3 md:p-6">
        <div className="flex items-center space-x-2 md:space-x-4">
          <div
            className={cn(
              "flex-shrink-0",
              state.stage === "error" && "text-red-500",
              state.stage === "complete" && "text-green-500",
              state.stage !== "error" &&
                state.stage !== "complete" &&
                "text-blue-500",
            )}
          >
            {state.stage === "error" ? (
              <div className="w-5 md:w-6 h-5 md:h-6 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-500 text-xs md:text-sm font-bold">
                  !
                </span>
              </div>
            ) : (
              getStageIcon(state.stage)
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p
              className={cn(
                "font-medium text-sm md:text-base",
                state.stage === "error" ? "text-red-700" : "text-gray-900",
              )}
            >
              {getStageText(state.stage)}
            </p>

            {state.message && (
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                {state.message}
              </p>
            )}
          </div>
        </div>

        {state.isProcessing && state.stage !== "error" && (
          <div className="mt-3 md:mt-4">
            <div className="flex justify-between text-xs md:text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{state.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${state.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
