"use client"

import { Info, Home, ArrowLeft, Terminal, RefreshCw, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50/50 p-4">
      <Card className="w-full max-w-2xl text-center">
        <CardContent className="pt-16">
          <div className="mb-8 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-red-500 flex items-center justify-center">

               {/* Error Icon */}
               <Terminal
                 className="h-12 w-12
                 text-destructive-foreground"
                 aria-hidden="true"
                 />
                  </div>
                 </div>
 
        {/* Heading */}
        <h1 className="mb-4 text-3xl md:text-5xl font-bold tracking-tight">
          404 - Page Not Found
        </h1>

        {/* Description */}
        <p className="mb-8 text-lg text-muted-foreground">
          Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been moved or deleted.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild>
          <Link
            href="/">
                <Home className="mr-2 h-4 w-4" />
            Go to Homepage
          </Link>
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
        </CardContent>
        </Card>
        </main>
  )
}
