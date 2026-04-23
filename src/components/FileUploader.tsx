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
  onFileRemove?: () => void
  isProcessing: boolean
  resetToken?: number
  className?: string
}

export function FileUploader({
  onFileSelect,
  onFileRemove,
  isProcessing,
  resetToken,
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
    [onFileSelect],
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

  React.useEffect(() => {
    setSelectedFile(null)
    setError(null)
  }, [resetToken])

  const removeFile = () => {
    setSelectedFile(null)
    setError(null)
    onFileRemove?.()
  }

  return (
    <div className={cn("w-full", className)}>
      {!selectedFile ? (
        <div
          {...getRootProps()}
          className={cn(
            "border-0 rounded-lg p-4 md:p-8 text-center cursor-pointer transition-colors",
            "hover:bg-blue-50",
            isDragActive && "bg-blue-50",
            isProcessing && "opacity-50 cursor-not-allowed",
            error && "bg-red-50",
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center space-y-2 md:space-y-4">
            <Upload
              className={cn(
                "w-8 md:w-12 h-8 md:h-12",
                isDragActive ? "text-blue-500" : "text-gray-400",
                error && "text-red-400",
              )}
            />
            <div>
              <p className="text-base md:text-lg font-medium text-gray-700">
                {isDragActive ? "Drop your resume here" : "Upload your resume"}
              </p>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                Drag & drop or click to select • PDF, DOC, DOCX • Max 5MB
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-lg p-3 md:p-4 bg-green-50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-0">
            <div className="flex items-center space-x-2 md:space-x-3">
              <FileText className="w-6 md:w-8 h-6 md:h-8 text-green-600 flex-shrink-0" />
              <div className="min-w-0">
                <p className="font-medium text-sm md:text-base text-gray-900 truncate">
                  {selectedFile.name}
                </p>
                <p className="text-xs md:text-sm text-gray-500">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>
            {!isProcessing && (
              <button
                onClick={removeFile}
                className="p-1 hover:bg-red-100 rounded-full transition-colors flex-shrink-0"
                aria-label="Remove file"
              >
                <X className="w-4 md:w-5 h-4 md:h-5 text-gray-500 hover:text-red-500" />
              </button>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="mt-2 md:mt-4 p-2 md:p-3 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2">
          <AlertCircle className="w-4 md:w-5 h-4 md:h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs md:text-sm text-red-700">{error}</p>
        </div>
      )}
    </div>
  )
}
