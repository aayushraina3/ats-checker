"use client"

import React, { useCallback, useState } from "react"
import { useDropzone, FileRejection } from "react-dropzone"
import { Upload, FileText, AlertCircle, X } from "lucide-react"
import {
  cn,
  formatFileSize,
  validateFileType,
  validateFileSize,
} from "@/lib/utils"

interface FileUploaderProps {
  onFileSelect: (file: File) => void
  isProcessing: boolean
  className?: string
}

export function FileUploader({
  onFileSelect,
  isProcessing,
  className,
}: FileUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      setError(null)

      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0]
        if (rejection.errors[0]?.code === "file-invalid-type") {
          setError("Please upload a PDF or Word document")
        } else if (rejection.errors[0]?.code === "file-too-large") {
          setError("File size must be less than 5MB")
        } else {
          setError("Invalid file. Please try again.")
        }
        return
      }

      if (acceptedFiles.length === 0) {
        setError("No valid files selected")
        return
      }

      const file = acceptedFiles[0]

      // Additional validation
      if (!validateFileType(file)) {
        setError("Please upload a PDF or Word document")
        return
      }

      if (!validateFileSize(file)) {
        setError("File size must be less than 5MB")
        return
      }

      setSelectedFile(file)
      onFileSelect(file)
    },
    [onFileSelect]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "application/msword": [".doc"],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false,
    disabled: isProcessing,
  })

  const removeFile = () => {
    setSelectedFile(null)
    setError(null)
  }

  return (
    <div className={cn("w-full", className)}>
      {!selectedFile ? (
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
            "hover:border-blue-400 hover:bg-blue-50",
            isDragActive && "border-blue-500 bg-blue-50",
            isProcessing && "opacity-50 cursor-not-allowed",
            error && "border-red-300 bg-red-50"
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center space-y-4">
            <Upload
              className={cn(
                "w-12 h-12",
                isDragActive ? "text-blue-500" : "text-gray-400",
                error && "text-red-400"
              )}
            />
            <div>
              <p className="text-lg font-medium text-gray-700">
                {isDragActive ? "Drop your resume here" : "Upload your resume"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Drag & drop or click to select • PDF, DOC, DOCX • Max 5MB
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="border rounded-lg p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">{selectedFile.name}</p>
                <p className="text-sm text-gray-500">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>
            {!isProcessing && (
              <button
                onClick={removeFile}
                className="p-1 hover:bg-red-100 rounded-full transition-colors"
                aria-label="Remove file"
              >
                <X className="w-5 h-5 text-gray-500 hover:text-red-500" />
              </button>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}
    </div>
  )
}
