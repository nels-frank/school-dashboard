"use client";

import Image from "next/image";
import {
  BookOpen,
  Bus,
  ClipboardList,
  DollarSign,
  GraduationCap,
  MessageSquare,
  Users,
  ArrowUpRight,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "./section-header";

const features = [
  {
    title: "Student Information System",
    description:
      "Manage student profiles, enrollment, academic records, and essential information from one secure and centralized platform.",
    icon: Users,
    image: "/images/enrollment.jpg",
  },
  {
    title: "Academic Excellence Suite",
    description:
      "Plan academic activities, manage examinations, process results, and monitor student performance with powerful academic tools.",
    icon: GraduationCap,
    image: "/images/examsmanagement.jpg",
  },
  {
    title: "Smart Communication Hub",
    description:
      "Keep schools, teachers, parents, and students connected through organized messaging, announcements, and timely notifications.",
    icon: MessageSquare,
    image: "/images/communication.jpg",
  },
  {
    title: "Financial Management Center",
    description:
      "Simplify school fees, billing, payments, financial records, and reporting with a streamlined financial management system.",
    icon: DollarSign,
    image: "/images/financialrecords.jpg",
  },
  {
    title: "Staff & HR Management",
    description:
      "Manage staff information, attendance, responsibilities, performance, and other essential administrative processes efficiently.",
    icon: ClipboardList,
    image: "/images/hr.jpg",
  },
  {
    title: "Transport & Safety Control",
    description:
      "Organize school transportation, routes, vehicles, and safety operations while keeping parents informed about transport activities.",
    icon: Bus,
    image: "/images/bus.jpg",
  },
   {
    title: "Break Period",
    description:
      "Student lunch, socialization, and safety operations during school hours.",
    icon: Bus,
    image: "/images/lunch.jpg",
  },
  {
    title: "Resource & Facility Manager",
    description:
      "Manage school resources, facilities, libraries, inventory, schedules, and other shared assets from one organized system.",
    icon: BookOpen,
    image: "/images/biotechnology.jpg",
  },
];

export default function GridFeatures() {
  return (
    <section className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-gradient-to-br from-background via-background to-blue-50/70 py-14 sm:py-16 md:py-20 lg:min-h-[88vh] lg:py-24">
      {/* Decorative background elements */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Section Header */}
        <SectionHeader
          title="Powerful Features"
          heading="Everything Your School Needs in One Platform"
          description="Streamline school administration, academics, communication, finance, and daily operations with an integrated platform built for modern educational institutions."
        />

        {/* Feature Grid */}
        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6 lg:mt-14 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className={`group relative overflow-hidden border-gray-200 bg-background shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 ${
                  index === 0
                    ? "md:col-span-2"
                    : index === features.length - 1
                      ? "md:col-span-2"
                      : ""
                }`}
              >
                <CardContent>
                  {/* Image */}
                  <div
                    className={`relative overflow-hidden bg-muted ${
                      index === 0 || index === features.length - 1
                        ? "aspect-[16/7] sm:aspect-[16/6]"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={feature.image}
                      alt={`${feature.title} preview`}
                      fill
                      sizes={
                        index === 0 || index === features.length - 1
                          ? "(max-width: 768px) 100vw, 90vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                      className="object-container object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-80" />

                    {/* Feature Number */}
                    <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-blue-700 text-xs font-extrabold text-white shadow-lg backdrop-blur-sm sm:left-5 sm:top-5 sm:h-10 sm:w-10">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Icon */}
                    <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg shadow-blue-950/20 sm:bottom-5 sm:left-5 sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-xl font-extrabold leading-tight tracking-tight text-foreground sm:text-2xl">
                          {feature.title}
                        </h3>

                        <p className="mt-3 text-sm font-bold leading-6 text-muted-foreground sm:text-base sm:leading-7">
                          {feature.description}
                        </p>
                      </div>

                      {/* Arrow */}
                      <div className="hidden shrink-0 rounded-full border border-gray-200 p-2 text-gray-400 transition-all duration-300 group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white sm:block">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Bottom Accent */}
                    <div className="mt-5 h-1 w-10 rounded-full bg-blue-700 transition-all duration-500 group-hover:w-20" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}