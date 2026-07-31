"use client"

import * as React from "react"
import { ChevronLeft, Edit2, Trash2, GraduationCap, Users, Plus, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"
import { Class } from "@/types/types"
import Image from "next/image"
import ClassForm from "../forms/academics/class-form"
import StreamForm from "../forms/academics/stream-form"


const classes = [
  { id: 1, name: "Class 5", sections: 3, totalStudents: 120 },
  { id: 2, name: "Class 6", sections: 2, totalStudents: 80 },
  { id: 3, name: "Class 7", sections: 4, totalStudents: 160 },
  { id: 4, name: "Class 8", sections: 3, totalStudents: 115 },
  { id: 5, name: "Class 9", sections: 2, totalStudents: 75 },
]

type Section = {
  name: string
  students: number
  classTeacher: string
}

const sections: Record<number, Section[]> = {
  1: [
    { name: "5A", students: 40, classTeacher: "Ms. Sarah" },
    { name: "5B", students: 38, classTeacher: "Mr. John" },
    { name: "5C", students: 42, classTeacher: "Ms. Emily" },
  ],
  2: [
    { name: "6A", students: 40, classTeacher: "Mr. David" },
    { name: "6B", students: 40, classTeacher: "Mrs. Grace" },
  ],
  3: [
    { name: "7A", students: 40, classTeacher: "Mrs. Ruth" },
    { name: "7B", students: 40, classTeacher: "Mr. Peter" },
    { name: "7C", students: 40, classTeacher: "Mrs. Janet" },
    { name: "7D", students: 40, classTeacher: "Mr. James" },
  ],
  4: [
    { name: "8A", students: 38, classTeacher: "Mrs. Esther" },
    { name: "8B", students: 39, classTeacher: "Mr. Daniel" },
    { name: "8C", students: 38, classTeacher: "Mrs. Rebecca" },
  ],
  5: [
    { name: "9A", students: 37, classTeacher: "Mr. Samuel" },
    { name: "9B", students: 38, classTeacher: "Mrs. Deborah" },
  ],
}

export default function ClassListing({ classes }: {classes: Class[] }) {
   const [selectedClass, setSelectedClass] = React.
   useState<string>("");
  //Find Streams when class is selected
  const streams = classes.
  find((c) => c.id === selectedClass)
  ?.streams || [];

  return (
    <div className="grid lg:grid-cols-[280px_1fr] h-[calc
    (100vh-2rem)] max-h-[calc(100vh-2rem)] gap-2 p-4 pt-2">
      {/* Left Sidebar */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 
        px-4 py-2">
          <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6" />
          <h2 className="text-xl font-bold">Classes</h2>
          
          </div>          
          <ClassForm />                
          </div>

          {classes.length>0 ?(
        <>
         <div className="px-4 py-2">
          <Input
            placeholder="Search classes..."
            className="h-9"
            type="search"
          />
        </div>
        <ScrollArea className="flex-1">
          <div className="px-2 space-y-3">
            {classes.map((classItem) => (
              <div
                key={classItem.id}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                  selectedClass === classItem.id
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-muted text-muted-foreground"
                )}
                onClick={() => setSelectedClass(classItem.id)}
              >
                <div className="flex flex-col gap-1 flex-1">
                  <div className="font-medium text-sm cursor-pointer">{classItem.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {classItem.streams.length} Sections
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {classItem._count.students} students
                  </div>
                </div>
                <Tooltip>
                 <TooltipTrigger asChild>
                   <Button
                      variant="ghost"
                        size="icon"
                           className="h-6 w-6 cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                    >
                    <Edit2 className="h-3 w-3" />
                  </Button>
               </TooltipTrigger>
               <TooltipContent
               side="top"
               className="rounded-lg px-3 py-1"
               >
               <p>Edit</p>
             </TooltipContent>
           </Tooltip>
           <Tooltip>
             <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                    size="icon"
                       className="h-6 w-6 cursor-pointer"
                          onClick={(e) => e.stopPropagation()}
                >
                <Trash2 className="h-3 w-3" />
             </Button>
          </TooltipTrigger>
          <TooltipContent 
          side="top"
          className="rounded-lg px-3 py-1"
          >
          <p>Delete</p>
       </TooltipContent>
    </Tooltip>
  </div>
))}
</div>
        </ScrollArea>
          </>
          ):(
        <div className="text-center">
        <BookOpen className="h-12 w-12 ml-28" />
        <h2 className="text-xl font-bold">No Classes Found</h2>
        <p className="text-xl font-semi-bold">
          Create your first classs to get started.
        </p>
        </div>
          )}
        </div>

      {/* Main Content */}
      {selectedClass ? (
              <div className="flex flex-col gap-4 rounded-lg border bg-card">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Go back</span>
            </Button>
            <div>
              <h2 className="text-xl font-semibold">
                {classes.find((c) => c.id === selectedClass)?.title}
              </h2>

              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <span>Classes</span>
                <span>/</span>
                <span>
                  {classes.find((c) => c.id === selectedClass)?.title}
                </span>
              </div>
            </div>
          </div>
          <StreamForm classId={selectedClass} />   
        </div>
        {/* Section Cards Where Streams are retrieved from classes */}
        {streams.length >0 ? (
          // If there are streams after the search, they should display
        <div className="flex-1 px-6 pb-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {streams.map((section) => (
              <Card key={section.title}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg">
                        {section.title}
                      </CardTitle>
                      <CardDescription>
                        Class Teacher: Nelson Frank
                      </CardDescription>
                    </div>
                    <div className="flex gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 cursor-pointer"
                      >
                        <Edit2 className="h-3 w-3" />
                      </Button>
                      </TooltipTrigger>
                      <TooltipContent
                      side="top"
                      className="rounded-lg px-3 py-1"
                      >
                     <p>Edit</p>
                    </TooltipContent>
                  </Tooltip>
                      <Tooltip>
                      <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      </TooltipTrigger>
                         <TooltipContent 
                         side="top"
                         className="rounded-lg px-3 py-1"
                         >
                           <p>Delete</p>
                         </TooltipContent>
                       </Tooltip>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {section._count.students} students
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        )
         // Else The class onClick should display No Streams
        :(
      <div className="flex items-center min-h-96 justify-center">
      <div className="flex flex-col items-center justify-center">
            <Image 
            src={"/images/empty.png"} 
            alt="empty" 
            width={512} 
            height={512} 
            className="w-36"
            />
            <p>No Streams</p>
      </div>
      </div> 
        )}
      </div>
      ):(
        <div className="">
          <p>Select a Class to see Details</p>
        </div>
      )}
    </div>
  )
}
