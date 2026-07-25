'use client'

import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { Pencil, Trash2, BookOpen, Code, Beaker, CheckCircle, Clock, Award, GraduationCap } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import SubjectForm from '../forms/academics/subject-form'
import { Subject } from '@/types/types'

const subjects = [
  {
    id: "1",
    name: "Calculus",
    slug: "calculus",
    code: "MATH101",
    shortName: "Calc",
    category: "CORE",
    type: "THEORY",
    passingMarks: 40,
    totalMarks: 100,
    departmentId: "1",
    isActive: true,
    isOptional: false,
    hasTheory: true,
    hasPractical: false,
    labRequired: false,
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-12-20"),
  },
  {
    id: "2",
    name: "Linear Algebra",
    slug: "linear-algebra",
    code: "MATH102",
    shortName: "LA",
    category: "CORE",
    type: "THEORY",
    passingMarks: 40,
    totalMarks: 100,
    departmentId: "1",
    isActive: true,
    isOptional: false,
    hasTheory: true,
    hasPractical: false,
    labRequired: false,
    createdAt: new Date("2023-01-20"),
    updatedAt: new Date("2023-12-20"),
  },
  {
    id: "3",
    name: "Physics",
    slug: "physics",
    code: "SCI101",
    shortName: "Phy",
    category: "CORE",
    type: "BOTH",
    passingMarks: 35,
    totalMarks: 100,
    departmentId: "2",
    isActive: true,
    isOptional: false,
    hasTheory: true,
    hasPractical: true,
    labRequired: true,
    createdAt: new Date("2023-02-01"),
    updatedAt: new Date("2023-12-15"),
  },
  {
    id: "4",
    name: "Chemistry",
    slug: "chemistry",
    code: "SCI102",
    shortName: "Chem",
    category: "CORE",
    type: "BOTH",
    passingMarks: 35,
    totalMarks: 100,
    departmentId: "2",
    isActive: true,
    isOptional: false,
    hasTheory: true,
    hasPractical: true,
    labRequired: true,
    createdAt: new Date("2023-02-05"),
    updatedAt: new Date("2023-12-15"),
  },
  {
    id: "5",
    name: "English Literature",
    slug: "english-literature",
    code: "ENG201",
    shortName: "Eng Lit",
    category: "LANGUAGE",
    type: "THEORY",
    passingMarks: 40,
    totalMarks: 100,
    departmentId: "3",
    isActive: true,
    isOptional: false,
    hasTheory: true,
    hasPractical: false,
    labRequired: false,
    createdAt: new Date("2023-03-10"),
    updatedAt: new Date("2023-12-18"),
  },
]
export type DepartmentOption={
    label:string
    value:string 
};

export default function SubjectListing({
departments,
subjects
}: {
    departments:DepartmentOption[],
    subjects:Subject[]
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  useEffect(() => {
    if (departments.length > 0 && !selectedSubject) {
      setSelectedSubject(subjects[0]);
    }
  }, [departments, selectedSubject]);
  
  if (!selectedSubject) {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
      <BookOpen className="h-12 w-12 text-muted-foreground" />

      <div className="text-center">
        <h2 className="text-xl font-bold">No Subjects Found</h2>
        <p className="text-xl font-semi-bold">
          Create your first subject to get started.
        </p>
      </div>

      <SubjectForm departments={departments} />
    </div>
  );
}

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      CORE: "bg-blue-100 text-blue-800",
      ELECTIVE: "bg-green-100 text-green-800",
      ADDITIONAL: "bg-purple-100 text-purple-800",
      VOCATIONAL: "bg-orange-100 text-orange-800",
      LANGUAGE: "bg-pink-100 text-pink-800",
      EXTRA_CURRICULAR: "bg-yellow-100 text-yellow-800",
    }
    return colors[category] || "bg-gray-100 text-gray-800"
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "THEORY":
        return <BookOpen className="h-4 w-4" />
      case "PRACTICAL":
        return <Beaker className="h-4 w-4" />
      case "BOTH":
        return <Code className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
       <div className="hidden md:flex w-80 flex-col border-r">
        <div className="border-b pb-1">
            <div className="flex items-center justify-between gap-2 
         px-4 py-2">
          <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6" />
          <h2 className="text-xl font-semibold">Subjects</h2>
          </div>
          <SubjectForm departments={departments} />
        </div>
        </div>
        <ScrollArea className="flex-1">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              onClick={() => setSelectedSubject(subject)}
              className={`p-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer ${
                selectedSubject.id === subject.id ? "bg-muted" : ""
              }`}
            >
              <span className="font-medium block">{subject.name}</span>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="w-80">
          <SheetHeader>
            <SheetTitle>Subjects</SheetTitle>
          </SheetHeader>
          <ScrollArea className="flex-1 mt-4">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                onClick={() => {
                  setSelectedSubject(subject)
                  setIsMobileOpen(false)
                }}
                className={`p-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer ${
                  selectedSubject.id === subject.id ? "bg-muted" : ""
                }`}
              >
                <div className="flex-1">
                  <span className="font-medium block">{subject.name}</span>
                  <span className="text-xs text-muted-foreground">{subject.code}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileOpen(true)}
            >
              <BookOpen className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{selectedSubject.name}</h1>
              <p className="text-sm text-muted-foreground">{selectedSubject.code}</p>
            </div>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Category</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(selectedSubject.category)}`}>
                  {selectedSubject.category}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Type</CardTitle>
                {getTypeIcon(selectedSubject.type)}
              </CardHeader>
              <CardContent>
                <div className="text-sm font-medium">{selectedSubject.type}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Passing Marks</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{selectedSubject.passingMarks}</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Subject Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Short Name:</span>
                  <span className="text-sm font-medium">{selectedSubject.shortName || "N/A"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Slug:</span>
                  <span className="text-sm font-medium">{selectedSubject.slug}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Created:</span>
                  <span className="text-sm">{format(selectedSubject.createdAt, "PPP")}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Last Updated:</span>
                  <span className="text-sm">{format(selectedSubject.updatedAt, "PPP")}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Components</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Theory</span>
                  </div>
                  <span className={`text-sm font-medium ${selectedSubject.hasTheory ? "text-green-600" : "text-gray-400"}`}>
                    {selectedSubject.hasTheory ? "✓" : "✗"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Beaker className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Practical</span>
                  </div>
                  <span className={`text-sm font-medium ${selectedSubject.hasPractical ? "text-green-600" : "text-gray-400"}`}>
                    {selectedSubject.hasPractical ? "✓" : "✗"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Lab Required</span>
                  </div>
                  <span className={`text-sm font-medium ${selectedSubject.labRequired ? "text-green-600" : "text-gray-400"}`}>
                    {selectedSubject.labRequired ? "✓" : "✗"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Status Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Active</p>
                      <p className="text-xs text-muted-foreground">Subject is active</p>
                    </div>
                    <span className={`text-sm font-medium ${selectedSubject.isActive ? "text-green-600" : "text-red-600"}`}>
                      {selectedSubject.isActive ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Optional</p>
                      <p className="text-xs text-muted-foreground">Subject is optional</p>
                    </div>
                    <span className={`text-sm font-medium ${selectedSubject.isOptional ? "text-blue-600" : "text-gray-600"}`}>
                      {selectedSubject.isOptional ? "Yes" : "No"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}