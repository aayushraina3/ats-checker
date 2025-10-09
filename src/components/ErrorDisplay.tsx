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
    <div
      className={`bg-red-50 border border-red-200 rounded-lg p-6 ${
        className || ""
      }`}
    >
      <div className="flex items-center space-x-3 mb-4">
        <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0" />
        <h3 className="font-semibold text-red-900">Something went wrong</h3>
      </div>

      <p className="text-red-800 mb-4">{error}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}

      <div className="mt-4 text-sm text-red-700">
        <p className="font-medium mb-2">Common issues:</p>
        <ul className="space-y-1 text-red-600">
          <li>• Make sure your file is a valid PDF or Word document</li>
          <li>• Check that your file size is under 5MB</li>
          <li>• Ensure your document contains readable text</li>
          <li>• Try uploading a different file format</li>
        </ul>
      </div>
    </div>
  )
}
