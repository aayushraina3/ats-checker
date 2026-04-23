"use client"

import React from "react"
import { AlertTriangle, RefreshCw } from "lucide-react"

interface ErrorDisplayProps {
  error: string
  onRetry?: () => void
  className?: string
}

export function ErrorDisplay({ error, onRetry, className }: ErrorDisplayProps) {
  return (
    <div className={`bg-red-50 rounded-lg p-3 md:p-6 ${className || ""}`}>
      <div className="flex items-center space-x-2 md:space-x-3 mb-2 md:mb-4">
        <AlertTriangle className="w-5 md:w-6 h-5 md:h-6 text-red-500 flex-shrink-0" />
        <h3 className="font-semibold text-sm md:text-base text-red-900">
          Something went wrong
        </h3>
      </div>

      <p className="text-red-800 mb-3 md:mb-4 text-sm md:text-base">{error}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-1.5 md:py-2 bg-red-600 text-white text-sm md:text-base rounded-lg hover:bg-red-700 transition-colors"
        >
          <RefreshCw className="w-3 md:w-4 h-3 md:h-4" />
          <span>Try Again</span>
        </button>
      )}

      <div className="mt-3 md:mt-4 text-xs md:text-sm text-red-700">
        <p className="font-medium mb-1 md:mb-2">Common issues:</p>
        <ul className="space-y-0.5 md:space-y-1 text-red-600">
          <li>• Make sure your file is a valid PDF or Word document</li>
          <li>• Check that your file size is under 5MB</li>
          <li>• Ensure your document contains readable text</li>
          <li>• Try uploading a different file format</li>
        </ul>
      </div>
    </div>
  )
}
