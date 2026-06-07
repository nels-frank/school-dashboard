"use client"

import { AlertCircle, ArrowLeft, Home, RefreshCw, RotateCcw } from 'lucide-react'
import { useEffect } from 'react'
import { Button } from "@/components/ui/button";


export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-sm p-12 max-w-2xl w-full text-center">
        {/* Error Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-32 h-32 rounded-full bg-red-500 flex items-center justify-center">
            <AlertCircle className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
        </div>

        {/* Heading */}
        <h1 className="mb-4 text-3xl md:text-5xl 
        font-bold tracking-tight">
          500 - Server Error
        </h1>

        {/* Description */}
        <p className="mb-8 text-lg text-muted-foreground">
          Sorry! Something went wrong on our server. We&apos;re working to fix the issue.
        </p>
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh Page
          </Button>

          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-6 mt-8">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SchoolProject. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}
