"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {

  Users,
  GraduationCap,
  ClipboardCheck,
  CreditCard,
  Laptop,
  BookOpen,
  UserCheck,
  Bus,
  MessageSquare,
  BarChart3,

  House,
  Bell,
  Menu,
  ChevronDown,
} from "lucide-react";

import { cn } from "@/lib/utils";

import Logo from "./logo";


const features = [
  {
    icon: Users,
    title: "Student Information System",
    description:
      "Complete student lifecycle management including admission, biodata, class history, and academic records.",
    href: "/features/student-information-system",
  },
  {
    icon: GraduationCap,
    title: "Academic & Curriculum Management",
    description:
      "Manage subjects, departments, class structure, grading system, and automated result computation.",
    href: "/features/academic-management",
  },
  {
    icon: ClipboardCheck,
    title: "Attendance Management",
    description:
      "Digital attendance tracking for students and staff with daily, termly, and yearly reports.",
    href: "/features/attendance-management",
  },
  {
    icon: CreditCard,
    title: "Fees & Billing System",
    description:
      "Invoice generation, online payments, installment tracking, and automated financial reporting.",
    href: "/features/fees-billing",
  },
  {
    icon: Laptop,
    title: "CBT & Online Examination",
    description:
      "Computer-based testing system with question banks, auto-grading, and instant result publishing.",
    href: "/features/cbt-exams",
  },
  {
    icon: BookOpen,
    title: "Library Management",
    description:
      "Track book inventory, borrowing, returns, overdue fines, and digital library records.",
    href: "/features/library-management",
  },
  {
    icon: UserCheck,
    title: "HR & Payroll Management",
    description:
      "Manage staff records, payroll processing, leave requests, and performance evaluation.",
    href: "/features/hr-payroll",
  },
  {
    icon: Bus,
    title: "Transport Management",
    description:
      "Manage school buses, routes, driver assignments, and student transport tracking.",
    href: "/features/transport-management",
  },
  {
    icon: House,
    title: "Hostel Management",
    description:
      "Room allocation, hostel fees tracking, visitor logs, and hostel attendance monitoring.",
    href: "/features/hostel-management",
  },
  {
    icon: MessageSquare,
    title: "Parent & Student Portal",
    description:
      "Dedicated portal for parents and students to view results, fees status, attendance, and announcements.",
    href: "/features/parent-student-portal",
  },
  {
    icon: Bell,
    title: "Communication & Notifications",
    description:
      "SMS, email, and in-app notifications for announcements, reminders, and emergency alerts.",
    href: "/features/communication",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description:
      "Real-time dashboards and detailed academic, financial, and operational reports.",
    href: "/features/analytics-reporting",
  },

];

export default function SiteHeader() {
  const [open, setOpen] = React.useState(false);
  const [showFeatures, setShowFeatures] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 mb-0 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Logo + Desktop Navigation */}
        <div className="flex min-w-0 items-center gap-4">
          <Logo variant="dark" />

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              {/* Home */}
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink
                    className="
                      inline-flex h-10 items-center justify-center
                      rounded-md px-4 py-2
                      text-sm font-bold
                      transition-colors
                      hover:bg-accent hover:text-accent-foreground
                      focus:bg-accent focus:text-accent-foreground
                      focus:outline-none
                    "
                  >
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Features */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-bold">
                  Features
                </NavigationMenuTrigger>

                <NavigationMenuContent className="bg-white p-4">
                  <div className="w-[800px] max-w-[calc(100vw-2rem)]">
                    <div className="mb-4 flex items-center justify-between border-b pb-3">
                      <h4 className="text-lg font-extrabold">
                        School Management Features
                      </h4>

                      <Link
                        href="/features"
                        className="text-sm font-bold text-blue-700 hover:underline"
                      >
                        View all
                      </Link>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                          <Link
                            key={feature.title}
                            href={feature.href}
                            className="group block"
                          >
                            <div className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-blue-50">
                              <div className="shrink-0 rounded-md bg-blue-700 p-2">
                                <Icon className="h-5 w-5 text-white" />
                              </div>

                              <div>
                                <h5 className="mb-1 text-sm font-extrabold group-hover:text-blue-700">
                                  {feature.title}
                                </h5>

                                <p className="line-clamp-2 text-xs font-medium leading-relaxed text-muted-foreground">
                                  {feature.description}
                                </p>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Pricing */}
              <NavigationMenuItem>
                <Link href="/#pricing" legacyBehavior passHref>
                  <NavigationMenuLink
                    className="
                      inline-flex h-10 items-center justify-center
                      rounded-md px-4 py-2
                      text-sm font-bold
                      transition-colors
                      hover:bg-accent hover:text-accent-foreground
                      focus:bg-accent focus:text-accent-foreground
                      focus:outline-none
                    "
                  >
                    Pricing
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* How It Works */}
              <NavigationMenuItem>
                <Link href="/How-it-works" legacyBehavior passHref>
                  <NavigationMenuLink
                    className="
                      inline-flex h-10 items-center justify-center
                      rounded-md px-4 py-2
                      text-sm font-bold
                      transition-colors
                      hover:bg-accent hover:text-accent-foreground
                      focus:bg-accent focus:text-accent-foreground
                      focus:outline-none
                    "
                  >
                    How it works
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            asChild
            variant="ghost"
            className="font-bold"
          >
            <Link href="/login">Log in</Link>
          </Button>

          <Button asChild className="font-bold">
            <Link href="/contact-us">Book Demo</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="
                  mr-1
                  h-12 w-12
                  shrink-0
                  rounded-lg
                  border-2
                  border-blue-700
                  bg-white
                  text-blue-700
                  shadow-sm
                  hover:bg-blue-50
                  sm:mr-0
                "
                aria-label="Open navigation menu"
              >
                <Menu className="h-7 w-7" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="w-[88%] max-w-sm bg-white p-0"
            >
              <SheetHeader className="border-b px-5 py-5">
                <SheetTitle className="text-left text-xl font-extrabold text-blue-700">
                  School Management
                </SheetTitle>
              </SheetHeader>

              <div className="flex h-[calc(100vh-81px)] flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto py-4">
                  {/* Home */}
                  <Link
                    href="/"
                    className="block px-5 py-3 text-lg font-bold hover:bg-blue-50"
                    onClick={() => setOpen(false)}
                  >
                    Home
                  </Link>

                  {/* Features */}
                  <button
                    type="button"
                    className="
                      flex w-full items-center justify-between
                      px-5 py-3
                      text-left text-lg font-bold
                      hover:bg-blue-50
                    "
                    onClick={() => setShowFeatures(!showFeatures)}
                  >
                    <span>Features</span>

                    <ChevronDown
                      className={cn(
                        "h-6 w-6 transition-transform",
                        showFeatures && "rotate-180"
                      )}
                    />
                  </button>

                  {showFeatures && (
                    <div className="max-h-[45vh] overflow-y-auto border-y bg-slate-50 px-4 py-3">
                      <div className="space-y-2">
                        {features.map((feature) => {
                          const Icon = feature.icon;

                          return (
                            <Link
                              key={feature.title}
                              href={feature.href}
                              className="flex items-start gap-3 rounded-lg p-3 hover:bg-white"
                              onClick={() => setOpen(false)}
                            >
                              <div className="shrink-0 rounded-md bg-blue-700 p-2">
                                <Icon className="h-5 w-5 text-white" />
                              </div>

                              <div>
                                <h5 className="mb-1 text-sm font-extrabold">
                                  {feature.title}
                                </h5>

                                <p className="text-xs font-medium leading-relaxed text-muted-foreground">
                                  {feature.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Pricing */}
                  <Link
                    href="/#pricing"
                    className="block px-5 py-3 text-lg font-bold hover:bg-blue-50"
                    onClick={() => setOpen(false)}
                  >
                    Pricing
                  </Link>

                  {/* How It Works */}
                  <Link
                    href="/How-it-works"
                    className="block px-5 py-3 text-lg font-bold hover:bg-blue-50"
                    onClick={() => setOpen(false)}
                  >
                    How it works
                  </Link>
                </div>

                {/* Mobile Actions */}
                <div className="border-t bg-white p-5">
                  <div className="grid gap-3">
                    <Button
                      asChild
                      variant="outline"
                      className="h-12 w-full text-base font-bold"
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/login">Log in</Link>
                    </Button>

                    <Button
                      asChild
                      className="h-12 w-full bg-blue-700 text-base font-bold hover:bg-blue-800"
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/contact-us">Book Demo</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
