"use client"

import React, { useState } from "react"
import { FileUploader } from "@/components/FileUploader"
import { LoadingIndicator } from "@/components/LoadingIndicator"
import { ScoreDisplay } from "@/components/ScoreDisplay"
import { ChecklistDisplay } from "@/components/ChecklistDisplay"
import { RecommendationsDisplay } from "@/components/RecommendationsDisplay"
import { ATSAnalysisResult, ProcessingState } from "@/types"
import { extractTextFromFileClientSide } from "@/lib/clientFileProcessor"
import { FileText, Briefcase, Star, CircleCheckBig } from "lucide-react"

export default function Home() {
  const [analysisResult, setAnalysisResult] =
    useState<ATSAnalysisResult | null>(null)
  const [processingState, setProcessingState] = useState<ProcessingState>({
    isProcessing: false,
    stage: "uploading",
    progress: 0,
    message: "",
  })

  const handleFileSelect = async (file: File) => {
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
      const resumeText = await extractTextFromFileClientSide(file)

      if (!resumeText.trim()) {
        throw new Error(
          "Could not extract text from the file. Please ensure the file contains readable text."
        )
      }

      // Update progress for AI analysis
      setProcessingState((prev) => ({
        ...prev,
        stage: "analyzing",
        progress: 60,
        message: "AI is analyzing your resume for ATS compatibility...",
      }))

      // Send extracted text to API
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeText,
          fileName: file.name,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to analyze resume")
      }

      const result: ATSAnalysisResult = await response.json()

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
      console.error("Error analyzing resume:", error)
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
    setProcessingState({
      isProcessing: false,
      stage: "uploading",
      progress: 0,
      message: "",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-200">
        <div className="max-w-6xl px-20 py-6">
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
            <div className="flex-grow flex items-center justify-center px-4 py-12">
              <div className="w-full max-w-3xl">
                {/* Hero Section */}
                <div className="text-center mb-12">
                  <div className="mb-8">
                    {/* <FileText className="w-16 h-16 text-blue-600 mx-auto mb-4" /> */}
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
                      Get Your Resume ATS-Ready
                    </h2>
                    <div className="flex justify-center">
                      <p className="text-lg text-gray-700 max-w-2xl mb-8 font-light leading-relaxed">
                        Upload your resume and get instant feedback on how well
                        it will perform in Applicant Tracking Systems used by
                        most companies.
                      </p>
                    </div>

                    {/* Features as Checklist */}
                    <div className="flex justify-center">
                      <div className="w-full max-w-lg text-left space-y-4">
                        <div className="flex items-center space-x-4">
                          <CircleCheckBig className="w-6 h-6 text-blue-600 flex-shrink-0" />
                          <span className="text-gray-700 font-medium text-lg">
                            AI-powered comprehensive resume analysis
                          </span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <CircleCheckBig className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                          <span className="text-gray-700 font-medium text-lg">
                            Detailed ATS compatibility scores for key areas{" "}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <CircleCheckBig className="w-6 h-6 text-green-600 flex-shrink-0" />
                          <span className="text-gray-700 font-medium text-lg">
                            Actionable tips to boost your resume&apos;s ATS
                            success
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <FileUploader
                  onFileSelect={handleFileSelect}
                  isProcessing={processingState.isProcessing}
                />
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
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  Analysis Results
                </h2>
                <button
                  onClick={resetAnalysis}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Analyze New Resume
                </button>
              </div>

              {/* Score Display */}
              <ScoreDisplay result={analysisResult} />

              {/* Two Column Layout for Checklist and Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ChecklistDisplay checklist={analysisResult.checklist} />
                <RecommendationsDisplay result={analysisResult} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/90 backdrop-blur-sm border-t border-gray-200 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center text-gray-500">
            <p className="font-light">
              &copy; 2025 ATSReady. Built with &#9825; by{" "}
              <a href="http://aayushraina.me">Aayush</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
