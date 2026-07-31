'use client'

import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { Pencil, Trash2, Users, BookOpen, DollarSign, Calendar, User, GraduationCap } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import DepartmentForm from '../forms/academics/department-form'
import { Department } from '@/types/types'

const departments = [
  {
    id: "1",
    name: "Mathematics Department",
    slug: "mathematics",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-12-20"),
    hodId: "hod1",
    hodName: "Dr. Alan Turing",
    hodStartDate: new Date("2023-01-15"),
    budget: 50000,
    budgetYear: "2023-2024",
    teachers: [
      { id: "1", name: "John Doe", subject: "Advanced Mathematics" },
      { id: "2", name: "Jane Smith", subject: "Statistics" },
    ],
    subjects: [
      { id: "1", name: "Calculus", code: "MATH101" },
      { id: "2", name: "Linear Algebra", code: "MATH102" },
      { id: "3", name: "Statistics", code: "MATH103" },
    ],
  },
  {
    id: "2",
    name: "Science Department",
    slug: "science",
    createdAt: new Date("2023-02-01"),
    updatedAt: new Date("2023-12-15"),
    hodId: "hod2",
    hodName: "Dr. Marie Curie",
    hodStartDate: new Date("2023-02-01"),
    budget: 75000,
    budgetYear: "2023-2024",
    teachers: [
      { id: "3", name: "Robert Wilson", subject: "Physics" },
      { id: "4", name: "Mary Johnson", subject: "Chemistry" },
    ],
    subjects: [
      { id: "4", name: "Physics", code: "SCI101" },
      { id: "5", name: "Chemistry", code: "SCI102" },
      { id: "6", name: "Biology", code: "SCI103" },
    ],
  },
]

export default function DepartmentListing({departments}:{departments:Department[]}) {
 //First Time Creation 
  const [selectedDept, setselectedDept] = useState<Department | null>(
  departments[0] ?? null
);

const [isMobileOpen, setIsMobileOpen] = useState(false);

useEffect(() => {
  if (departments.length > 0 && !selectedDept) {
    setselectedDept(departments[0]);
  }
}, [departments, selectedDept]);

  if (!selectedDept) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
        <BookOpen className="h-12 w-12 text-muted-foreground" />
  
        <div className="text-center">
          <h2 className="text-xl font-bold">No Department Found</h2>
          <p className="text-xl font-semi-bold">
            Create your first department to get started.
          </p>
        </div>
        <DepartmentForm />
      </div>
    );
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
          <h2 className="text-xl font-bold">Departments</h2>
          </div>          
          <DepartmentForm />                
          </div>
        </div>
        <ScrollArea className="flex-1">
          {departments.map((dept) => (
            <div
              key={dept.id}
              onClick={() => setselectedDept(dept)}
              className={`p-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer ${
                selectedDept.id === dept.id ? "bg-muted" : ""
              }`}
            >
              <span className="font-medium">{dept.name}</span>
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
            <SheetTitle>Departments</SheetTitle>
          </SheetHeader>
          <ScrollArea className="flex-1 mt-4">
            {departments.map((dept) => (
              <div
                key={dept.id}
                onClick={() => {
                  setselectedDept(dept)
                  setIsMobileOpen(false)
                }}
                className={`p-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer ${
                  selectedDept.id === dept.id ? "bg-muted" : ""
                }`}
              >
                <span className="font-medium">{dept.name}</span>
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
              <Users className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold">{selectedDept.name} Department</h1>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Teachers</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {[
            { id: "1", name: "John Doe", subject: "Advanced Mathematics" },
            { id: "2", name: "Jane Smith", subject: "Statistics" },
            ].length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Subjects</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {[
           { id: "4", name: "Physics", code: "SCI101" },
          { id: "5", name: "Chemistry", code: "SCI102" },
          { id: "6", name: "Biology", code: "SCI103" },
          ].length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Annual Budget
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                
                <div className="text-2xl font-bold">
                  {/* ${selectedDept.budget?.toLocaleString()} */}
                  $ 75000
                </div>
                <p className="text-xs text-muted-foreground">
                  {/* FY {selectedDept.budgetYear} */}
                FY 2023-2024
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Department Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Created:</span>
                  <span className="text-sm">
                    {format(selectedDept.createdAt, "PPP")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">HOD:</span>
                  <span className="text-sm font-medium">
                    Dr. Alan Turing
                    {/* {selectedDept.hodName} */}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    HOD Since:
                    </span>
                  <span className="text-sm">
                    {selectedDept.hodStartDate
                      ? format(new Date("2023-01-15"), "PPP")
                      : "Not assigned"}
                  </span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Teachers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                { id: "1", name: "John Doe", subject: "Advanced Mathematics" },
                { id: "2", name: "Jane Smith", subject: "Statistics" },
                ].map((teacher) => (
                    <div
                      key={teacher.id}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium">{teacher.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {teacher.subject}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Subjects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                 { id: "4", name: "Physics", code: "SCI101" },
                 { id: "5", name: "Chemistry", code: "SCI102" },
                 { id: "6", name: "Biology", code: "SCI103" },
                 ].map((subject) => (
                    <div
                      key={subject.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{subject.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {subject.code}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}