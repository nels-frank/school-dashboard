"use client"

import {
  BarChart2,
  CheckCircle2,
  DollarSign,
  GraduationCap,
  Users,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import SectionHeader from "./section-header"

const features = [
  {
    icon: Users,
    tab: "Students",
    title: "Student Management",
    description:
      "Manage student information, enrollment, academic records, parent access, and student performance from one secure platform.",
    href: "/images/studentmanagement.jpg",
    subFeatures: [
      "Digital student profiles with complete academic history",
      "Automated enrollment and registration process",
      "Parent portal access with real-time updates",
      "Student performance tracking and analytics",
      "Digital document management for student records",
      "Custom fields for additional student information",
      "Bulk student data import and export",
      "Student behavior and disciplinary record tracking",
    ],
    image: "/images/studentmanagement.jpg",
  },
  {
    icon: GraduationCap,
    tab: "Academics",
    title: "Academic Management",
    description:
      "Streamline curriculum planning, examinations, grading, scheduling, and report card generation in one unified system.",
    href: "/features/academic-management",
    subFeatures: [
      "Dynamic curriculum and syllabus management",
      "Automated grade calculation and GPA tracking",
      "Custom report card generation",
      "Assignment and homework management",
      "Online examination system with multiple question types",
      "Academic calendar management",
      "Course and class scheduling",
      "Learning resource distribution",
    ],
    image: "/images/placeholder.JPG",
  },
  {
    icon: DollarSign,
    tab: "Finance",
    title: "Financial Management",
    description:
      "Manage school fees, payments, invoices, expenses, payroll, scholarships, and financial reporting with greater efficiency.",
    href: "/features/finance",
    subFeatures: [
      "Online fee payment gateway integration",
      "Automated invoice generation",
      "Payment reminder system",
      "Financial reporting and analytics",
      "Salary and payroll management",
      "Expense tracking and budgeting",
      "Scholarship management",
      "Multiple payment method support",
    ],
    image: "/images/placeholder.JPG",
  },
  {
    icon: BarChart2,
    tab: "Analytics",
    title: "Analytics & Reports",
    description:
      "Turn school data into meaningful insights with powerful dashboards, performance analysis, and customizable reports.",
    href: "/features/analytics",
    subFeatures: [
      "Customizable dashboard with key metrics",
      "Performance trend analysis",
      "Financial insights and projections",
      "Student progress tracking",
      "Staff performance analytics",
      "Custom report generation",
      "Data export in multiple formats",
    ],
    image: "/images/placeholder.JPG",
  },
]

export default function TabbedFeatures() {
  return (
    <section className="w-full bg-background py-4 sm:py-6 md:py-6 lg:py-6">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <SectionHeader
          title="Additional Features"
          heading="Everything Your School Needs"
          description="Streamline your entire school operation with a comprehensive suite of integrated modules designed for modern educational institutions."
        />

        <Tabs
          defaultValue={features[0].tab.toLowerCase()}
          className="mt-10 w-full sm:mt-12 md:mt-14"
        >
          {/* Responsive Tabs */}
          <div className="w-full overflow-x-auto pb-2">
            <TabsList
              className="
                flex h-auto min-w-max w-full
                justify-start gap-1
                rounded-xl bg-muted/60 p-1
                sm:justify-center
                md:gap-2
              "
            >
              {features.map((feature) => {
                const Icon = feature.icon

                return (
                  <TabsTrigger
                    key={feature.tab}
                    value={feature.tab.toLowerCase()}
                    className="
                      flex min-h-12 shrink-0 items-center justify-center
                      gap-2 rounded-lg
                      px-4 py-2
                      text-sm font-extrabold
                      transition-all
                      sm:px-5
                      sm:text-base
                      md:min-h-14 md:px-6
                      data-[state=active]:bg-blue-700
                      data-[state=active]:text-white
                      data-[state=active]:shadow-md
                    "
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span>{feature.tab}</span>
                  </TabsTrigger>
                )
              })}
            </TabsList>
          </div>

          {/* Feature Content */}
          {features.map((feature) => (
            <TabsContent
              key={feature.tab}
              value={feature.tab.toLowerCase()}
              className="mt-8 focus-visible:outline-none sm:mt-10 md:mt-12"
            >
              <div
                className="
                  grid items-center gap-8
                  lg:grid-cols-2 lg:gap-12
                  xl:gap-16
                "
              >
                {/* Text Content */}
                <div className="order-2 space-y-6 lg:order-1">
                  <div className="flex items-start gap-4">
                    <div
                      className="
                        flex h-12 w-12 shrink-0 items-center justify-center
                        rounded-xl bg-blue-700 text-white
                        shadow-md
                        sm:h-14 sm:w-14
                      "
                    >
                      <feature.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </div>

                    <div>
                      <p className="mb-1 text-sm font-extrabold uppercase tracking-wide text-blue-700">
                        {feature.tab}
                      </p>

                      <h2
                        className="
                          text-2xl font-extrabold tracking-tight
                          text-foreground
                          sm:text-3xl
                          md:text-4xl
                        "
                      >
                        {feature.title}
                      </h2>
                    </div>
                  </div>

                  <p
                    className="
                      max-w-2xl
                      text-base font-bold leading-7 text-muted-foreground
                      sm:text-lg sm:leading-8
                      md:text-xl
                    "
                  >
                    {feature.description}
                  </p>

                  {/* Feature List */}
                  <Card className="overflow-hidden rounded-2xl border shadow-sm">
                    <CardContent className="grid gap-1 p-0 sm:p-5">
                      {feature.subFeatures.map((subFeature, index) => (
                        <div
                          key={index}
                          className="
                            flex items-start gap-3
                            rounded-lg p-2
                            transition-colors
                            hover:bg-blue-50
                            sm:gap-4 sm:p-3
                          "
                        >
                          <div
                            className="
                              flex h-8 w-8 shrink-0 items-center justify-center
                              rounded-lg bg-blue-700 text-sm font-extrabold text-white
                              sm:h-9 sm:w-9
                            "
                          >
                            {index + 1}
                          </div>

                          <div className="flex items-start gap-2 pt-1">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />

                            <span
                              className="
                                text-sm font-bold leading-6
                                text-foreground
                                sm:text-base sm:leading-7
                              "
                            >
                              {subFeature}
                            </span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Button
                    asChild
                    size="lg"
                    className="
                      h-12 w-full rounded-xl
                      bg-blue-700 px-6
                      text-base font-extrabold
                      shadow-md
                      hover:bg-blue-800
                      sm:w-auto
                    "
                  >
                    <Link href={feature.href}>
                      Learn More About {feature.title}
                    </Link>
                  </Button>
                </div>

                {/* Image / Product Preview */}
                <div className="order-1 lg:order-2">
                  <div
                    className="
                      relative aspect-[4/3]
                      w-full overflow-hidden
                      rounded-2xl border
                      bg-muted
                      shadow-xl
                      sm:aspect-video
                      lg:aspect-[4/3]
                    "
                  >
                    <Image
                      src={feature.image}
                      alt={`${feature.title} preview`}
                      fill
                      sizes="
                        (max-width: 640px) 100vw,
                        (max-width: 1024px) 100vw,
                        50vw
                      "
                      className="object-cover object-top"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    {/* Floating Label */}
                    <div
                      className="
                        absolute bottom-4 left-4
                        rounded-xl bg-white/95 px-4 py-3
                        shadow-lg backdrop-blur-sm
                        sm:bottom-6 sm:left-6
                      "
                    >
                      <p className="text-xs font-extrabold uppercase tracking-wide text-blue-700">
                        School Management
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-gray-900 sm:text-base">
                        {feature.title}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}