"use client";

import * as React from "react";
import {
  ArrowRight,
  BookOpen,
  Users,
  Calendar,
  TrendingUp,
  Clock,
  LayoutGrid,
} from "lucide-react";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getServerUser } from "@/actions/auth";
import { WelcomeBanner } from "@/components/dashboard/welcome-message";
import { redirect } from "next/navigation";
import { Analytics } from "@/actions/analytics";
import { title } from "process";

const attendanceData = [
  { name: "Mon", value: 92 },
  { name: "Tue", value: 95 },
  { name: "Wed", value: 88 },
  { name: "Thu", value: 91 },
  { name: "Fri", value: 94 },
  { name: "Sat", value: 87 },
  { name: "Sun", value: 0 },
];

const enrollmentData = [
  { name: "Jan", value: 450 },
  { name: "Feb", value: 480 },
  { name: "Mar", value: 520 },
  { name: "Apr", value: 545 },
  { name: "May", value: 580 },
  { name: "Jun", value: 620 },
];

const upcomingEvents = [
  {
    title: "Annual Sports Day",
    date: "2024-11-15",
    type: "Event",
    students: 450,
  },
  {
    title: "Parent-Teacher Meeting",
    date: "2024-11-20",
    type: "Meeting",
    students: 350,
  },
  {
    title: "Science Fair Exhibition",
    date: "2024-11-25",
    type: "Exhibition",
    students: 200,
  },
  {
    title: "Cultural Program",
    date: "2024-12-01",
    type: "Event",
    students: 420,
  },
];

export default function DashboardContent({analytics}:{
  analytics: Analytics[];
}) { 
  const colors = [
    "bg-blue-400",
    "bg-teal-500",
    "bg-green-400",
    "bg-orange-400"
  ]; 
return (
  <div className="space-y-6">
    {analytics.length > 0 && (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {analytics.map((item, i) => {
          const color=colors[i % colors.length]
          return(
            <Card key={i} className="relative overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {item.title}
                  </p>
                  <p className="text-2xl font-semibold tracking-tight">
                    {item.count.toLocaleString()}
                  </p>
                </div>
                <div className={`${color} bg-opacity-10 p-2 rounded-full`}>
                  <LayoutGrid className={`h-4 w-4 ${color.replace("bg-", "text-")}`} />
                </div>
                </div>
                <button className="mt-3 text-sm font-medium 
                text-blue-500 hover:text-blue-600 
                transition-colors cursor-pointer">
                  View details ➜
                </button>
              </CardContent>
            </Card>
        //   <Card key={i}
        //     className="border-slate-200">
        //   <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        //     <CardTitle className="text-sm font-medium text-slate-700">
        //       {/* Total Students Fetch */}
        //       {item.title}
        //     </CardTitle>
        //     <Users className="h-4 w-4 text-blue-500" />
        //   </CardHeader>
        //   <CardContent>
        //     {/* Total Students counts */}
        //     <div className="text-2xl font-bold text-slate-900">{item.
        //     count.toLocaleString()}</div>
        //     <Button
        //       variant="link"
        //       className="px-0 text-xs text-slate-500 hover:text-blue-600"
        //     >
        //       View Details
        //     </Button>
        //   </CardContent>
        // </Card>
          );

        })}
      </div>
    )}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-base text-slate-900">
                Weekly Attendance
              </CardTitle>
              <p className="text-xs text-slate-500 mt-1">
                Mon 1st - Sun 7th Nov
              </p>
            </div>
            <Button variant="ghost" className="h-8 text-xs cursor-pointer">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="w-full">
            <div className="w-full min-w-0 h-[180px] md:h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceData}>
                  <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  />
                  <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  />
                  <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  />
                  </LineChart>
                </ResponsiveContainer>
               </div>
               <div className="text-sm text-slate-600 mt-3">
               Highest attendance on{" "}
               <span className="font-medium text-slate-900">
               Friday (94%)
               </span>
               </div>
               <div className="text-xs text-slate-500">
               Tracking student attendance for the current week
               </div>
               </CardContent>
               </Card>
              <Card className="border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                 <div>
                   <CardTitle className="text-base text-slate-900">
                   Student Enrollment Trend
                   </CardTitle>
               <p className="text-xs text-slate-500 mt-1">
                Last 6 months growth
              </p>
            </div>
          </CardHeader>
          <CardContent className="w-full">
            <div className="w-full min-w-0 h-[180px] md:h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={enrollmentData}>
                <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <Bar
                dataKey="value"
                fill="rgb(37, 99, 235)"
                radius={[4, 4, 0, 0]}
                />
              </BarChart>
             </ResponsiveContainer>
            </div>
  <div className="text-sm text-slate-600 mt-3">
    Total growth:{" "}
    <span className="font-medium text-slate-900">
      170 students
    </span>
  </div>

  <div className="text-xs text-slate-500">
    Steady enrollment increase throughout the academic year
  </div>
</CardContent>
        </Card>
      </div>

      <Card className="border-slate-200">
        <CardHeader>
          <Tabs defaultValue="upcoming-events" className="w-full">
            <div className="flex items-center justify-between mb-4">
              <TabsList className="bg-slate-100">
                <TabsTrigger 
                  value="upcoming-events"
                  className="data-[state=active]:bg-white data-[state=active]:text-slate-900"
                >
                  Upcoming Events
                </TabsTrigger>
                <TabsTrigger 
                  value="announcements"
                  className="data-[state=active]:bg-white data-[state=active]:text-slate-900"
                >
                  Announcements
                </TabsTrigger>
              </TabsList>
              <Button variant="ghost" className="h-8 text-xs cursor-pointer">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <TabsContent
              value="upcoming-events"
              className="border-none p-0 space-y-3"
            >
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1 mb-3 sm:mb-0">
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {event.type}
                        </Badge>
                        <span className="text-xs text-slate-500">
                          {event.date}
                        </span>
                        <span className="text-xs text-slate-600">
                          {event.students} participants
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full sm:w-auto cursor-pointer">
                    Details
                  </Button>
                </div>
              ))}
            </TabsContent>

            <TabsContent
              value="announcements"
              className="border-none p-0 space-y-3"
            >
              <div className="p-4 border border-slate-200 rounded-lg bg-blue-50">
                <p className="font-medium text-slate-900">Exam Schedule Released</p>
                <p className="text-sm text-slate-600 mt-2">
                  Final examination schedule for Q2 has been announced. Check the portal
                  for detailed timetables.
                </p>
              </div>
              <div className="p-4 border border-slate-200 rounded-lg bg-green-50">
                <p className="font-medium text-slate-900">Admissions Open</p>
                <p className="text-sm text-slate-600 mt-2">
                  Online admissions for new academic year are now open. Apply through
                  SchoolPro portal.
                </p>
              </div>
              <div className="p-4 border border-slate-200 rounded-lg bg-purple-50">
                <p className="font-medium text-slate-900">Scholarship Program</p>
                <p className="text-sm text-slate-600 mt-2">
                  Merit-based scholarships available for deserving students. Deadline
                  extended to Nov 30th.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardHeader>
      </Card>
    </div>
  );
}
