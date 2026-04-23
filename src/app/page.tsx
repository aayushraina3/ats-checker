"use client"

import React, { useState } from "react"
import Script from "next/script"
import { FileUploader } from "@/components/FileUploader"
import { LoadingIndicator } from "@/components/LoadingIndicator"
import { ScoreDisplay } from "@/components/ScoreDisplay"
import { ChecklistDisplay } from "@/components/ChecklistDisplay"
import { RecommendationsDisplay } from "@/components/RecommendationsDisplay"
import { ATSAnalysisResult, ProcessingState } from "@/types"
import { extractTextFromFileClientSide } from "@/lib/clientFileProcessor"
import { PuterService } from "@/lib/puterService"
import { CircleCheckBig, FileText, Sparkles } from "lucide-react"

export default function Home() {
  const [analysisResult, setAnalysisResult] =
    useState<ATSAnalysisResult | null>(null)
  const [jobDescription, setJobDescription] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [resetToken, setResetToken] = useState(0)
  const [isPuterReady, setIsPuterReady] = useState(false)
  const [processingState, setProcessingState] = useState<ProcessingState>({
    isProcessing: false,
    stage: "uploading",
    progress: 0,
    message: "",
  })

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setProcessingState({
        isProcessing: false,
        stage: "error",
        progress: 0,
        message: "Please upload a CV before starting analysis.",
      })
      return
    }

    if (jobDescription.trim().length < 80) {
      setProcessingState({
        isProcessing: false,
        stage: "error",
        progress: 0,
        message:
          "Please provide a more detailed job description (at least 80 characters).",
      })
      return
    }

    if (!isPuterReady) {
      setProcessingState({
        isProcessing: false,
        stage: "error",
        progress: 0,
        message:
          "Puter API is still loading. Please wait a moment and try again.",
      })
      return
    }

    setAnalysisResult(null)
    setProcessingState({
      isProcessing: true,
      stage: "uploading",
      progress: 10,
      message: "Preparing file for analysis...",
    })

    try {
      // Update progress for file extraction
      setProcessingState((prev) => ({
        ...prev,
        stage: "extracting",
        progress: 30,
        message: "Extracting text from your resume...",
      }))

      // Extract text client-side
      const resumeText = await extractTextFromFileClientSide(selectedFile)

      if (!resumeText.trim()) {
        throw new Error(
          "Could not extract text from the file. Please ensure the file contains readable text.",
        )
      }

      // Update progress for AI analysis
      setProcessingState((prev) => ({
        ...prev,
        stage: "analyzing",
        progress: 60,
        message: "Comparing CV with the job description using Puter AI...",
      }))

      const result = await PuterService.analyzeResume(
        resumeText,
        jobDescription,
      )

      // Complete processing
      setProcessingState((prev) => ({
        ...prev,
        stage: "complete",
        progress: 100,
        message: "Analysis complete!",
      }))

      // Set results
      setAnalysisResult(result)

      // Reset processing state after a delay
      setTimeout(() => {
        setProcessingState((prev) => ({
          ...prev,
          isProcessing: false,
        }))
      }, 1500)
    } catch (error) {
      setProcessingState({
        isProcessing: false,
        stage: "error",
        progress: 0,
        message:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      })
    }
  }

  const resetAnalysis = () => {
    setAnalysisResult(null)
    setSelectedFile(null)
    setJobDescription("")
    setResetToken((prev) => prev + 1)
    setProcessingState({
      isProcessing: false,
      stage: "uploading",
      progress: 0,
      message: "",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <Script
        src="https://js.puter.com/v2/"
        strategy="afterInteractive"
        onLoad={() => setIsPuterReady(true)}
      />

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm">
        <div className="max-w-6xl px-4 md:px-20 py-4 md:py-6">
          <div className="">
            <div className="">
              <h1
                className="text-2xl md:text-3xl font-bold text-gray-900"
                style={{ fontFamily: "var(--font-dancing-script)" }}
              >
                ATSReady
              </h1>
              {/* <p className="text-gray-500 font-light text-lg">
                Optimize your resume for Applicant Tracking Systems
              </p> */}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {!analysisResult &&
          !processingState.isProcessing &&
          processingState.stage !== "error" && (
            <div className="flex-grow flex items-center justify-center px-4 py-6 md:py-12">
              <div className="w-full max-w-7xl">
                {/* Layout: Left card (70/30 split) + Right text */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 h-auto md:h-[calc(100vh-250px)]">
                  {/* Left: Split Card */}
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-auto md:h-full">
                    {/* Top 70% - Job Description */}
                    <div className="flex-[7] flex flex-col p-4 md:p-6 border-b border-gray-100">
                      <div className="flex items-center gap-2 mb-2 md:mb-3">
                        <FileText className="w-4 md:w-5 h-4 md:h-5 text-blue-600" />
                        <h3 className="text-base md:text-lg font-semibold text-gray-900">
                          Job Description
                        </h3>
                      </div>
                      <textarea
                        value={jobDescription}
                        onChange={(event) =>
                          setJobDescription(event.target.value)
                        }
                        placeholder="Paste the role description, required skills, and responsibilities..."
                        className="flex-1 rounded-lg p-2 md:p-3 text-sm md:text-base text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        maxLength={12000}
                        disabled={processingState.isProcessing}
                      />
                      <p className="text-xs text-gray-500 mt-1 md:mt-2">
                        {jobDescription.length}/12000 characters
                      </p>
                    </div>

                    {/* Bottom 30% - Upload Box */}
                    <div className="flex-[3] flex flex-col p-4 md:p-6">
                      <div className="flex items-center gap-2 mb-2 md:mb-3">
                        <Sparkles className="w-4 md:w-5 h-4 md:h-5 text-green-600" />
                        <h3 className="text-base md:text-lg font-semibold text-gray-900">
                          Upload CV
                        </h3>
                      </div>
                      <FileUploader
                        onFileSelect={(file) => {
                          setSelectedFile(file)
                          setProcessingState((prev) => ({
                            ...prev,
                            stage: "uploading",
                            message: "",
                          }))
                        }}
                        onFileRemove={() => setSelectedFile(null)}
                        isProcessing={processingState.isProcessing}
                        resetToken={resetToken}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  {/* Right: Text Content */}
                  <div className="flex flex-col justify-center space-y-4 md:space-y-6">
                    <div>
                      <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-2 md:mb-4 leading-tight">
                        Measure CV Match Against Any Job Description
                      </h2>
                      <p className="text-sm md:text-lg text-gray-700 font-light leading-relaxed">
                        Paste the job description, upload your CV, and get
                        metric-by-metric ATS compatibility scores with targeted
                        suggestions.
                      </p>
                    </div>

                    {/* Features */}
                    <div className="space-y-2 md:space-y-4">
                      <div className="flex items-center space-x-2 md:space-x-4">
                        <CircleCheckBig className="w-5 md:w-6 h-5 md:h-6 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700 font-medium text-sm md:text-lg">
                          Side-by-side job-to-CV analysis
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 md:space-x-4">
                        <CircleCheckBig className="w-5 md:w-6 h-5 md:h-6 text-yellow-500 flex-shrink-0" />
                        <span className="text-gray-700 font-medium text-sm md:text-lg">
                          Per-metric percentage match scoring
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 md:space-x-4">
                        <CircleCheckBig className="w-5 md:w-6 h-5 md:h-6 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700 font-medium text-sm md:text-lg">
                          Specific improvement suggestions for each metric
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 pt-4 md:pt-6">
                      <button
                        type="button"
                        onClick={handleAnalyze}
                        disabled={
                          processingState.isProcessing ||
                          !selectedFile ||
                          jobDescription.trim().length < 80 ||
                          !isPuterReady
                        }
                        className="w-full md:w-auto px-4 md:px-6 py-2 md:py-3 rounded-lg bg-blue-600 text-white font-semibold text-sm md:text-base disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
                      >
                        Analyze CV Match
                      </button>
                      <p className="text-xs md:text-sm text-gray-600">
                        {isPuterReady
                          ? "Puter API ready"
                          : "Loading Puter API..."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        {/* Processing State */}
        {(processingState.isProcessing ||
          processingState.stage === "complete" ||
          processingState.stage === "error") && (
          <div className="flex-grow flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-2xl">
              <LoadingIndicator state={processingState} />

              {processingState.stage === "error" && (
                <div className="flex justify-center mt-6">
                  <button
                    onClick={resetAnalysis}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Results */}
        {analysisResult && !processingState.isProcessing && (
          <div className="flex-grow px-4 py-12">
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Header with Reset Button */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-0">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Analysis Results
                </h2>
                <button
                  onClick={resetAnalysis}
                  className="w-full md:w-auto px-3 md:px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm md:text-base"
                >
                  Analyze New Resume
                </button>
              </div>

              {/* Score Display */}
              <ScoreDisplay result={analysisResult} />

              {/* Two Column Layout for Checklist and Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
                <ChecklistDisplay metrics={analysisResult.metrics} />
                <RecommendationsDisplay result={analysisResult} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/90 backdrop-blur-sm mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-4 md:py-8">
          <div className="text-center text-gray-500">
            <p className="font-light text-xs md:text-sm">
              &copy; 2025 ATSReady. Built with &#9825; by{" "}
              <a href="http://aayushraina.me">Aayush</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
