"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export function DashboardPreview() {
  return (
    <section className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-gradient-to-br from-background via-background to-blue-50/70 py-14 sm:py-6 md:py-6 lg:min-h-[88vh] lg:py-6">
      {/* Decorative background elements */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-6 w-full max-w-3xl text-center sm:mb-6 md:mb-6 lg:mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm sm:tracking-[0.22em]">
          System Dashboard
        </p>

         <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-gray-900 sm:mt-3 sm:text-3xl md:text-4xl lg:text-5xl">
          Everything Your School Needs
          <span className="mt-1 block text-blue-700 sm:mt-2">
            In One Powerful Dashboard
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-3xl px-0 text-base font-extrabold leading-7 text-gray-700 sm:mt-5 sm:px-2 sm:text-lg sm:leading-8 md:px-0 md:text-xl md:leading-8">
          Manage students, teachers, academics, results, users, and school
          operations from one modern and intuitive platform.
        </p>
        </div>

        {/* Dashboard Showcase */}
        <div className="relative mx-auto w-full max-w-6xl">
          {/* Background Glow */}
          <div
            className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl bg-blue-700/10 blur-2xl sm:-inset-4 sm:rounded-[2rem] sm:blur-3xl"
            aria-hidden="true"
          />

          {/* Browser Frame */}
          <Card className="group w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl shadow-gray-900/10 transition-all duration-500 hover:shadow-blue-900/20 sm:rounded-2xl md:rounded-3xl md:shadow-2xl">
            <CardContent className="p-0">
              {/* Browser Header */}
              <div className="flex h-9 items-center border-b border-gray-200 bg-gray-50 px-3 sm:h-11 sm:px-4 md:h-14 md:px-5">
                {/* Traffic Lights */}
                <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-400 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3" />
                  <span className="h-2 w-2 rounded-full bg-green-500 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3" />
                </div>

                {/* Address Bar */}
                <div className="mx-auto flex h-5 min-w-0 max-w-[65%] flex-1 items-center justify-center rounded-md border border-gray-200 bg-white px-2 text-[7px] text-gray-400 shadow-sm sm:h-7 sm:max-w-[55%] sm:px-3 sm:text-[10px] md:h-8 md:text-xs">
                  <span className="truncate">
                    school-management-system.app/dashboard
                  </span>
                </div>

                {/* Right Spacer */}
                <div className="w-7 shrink-0 sm:w-10 md:w-[52px]" />
              </div>

              {/* Dashboard */}
              <div className="relative w-full overflow-hidden bg-gray-100">
                <Image
                  src="/images/AdminDashboard.JPG"
                  alt="Modern School Management System dashboard"
                  width={4800}
                  height={3315}
                  priority
                  sizes="100vw"
                  className="
                    block
                    h-auto
                    w-full
                    max-w-full
                    object-contain
                    object-top
                    transition-transform
                    duration-700
                    group-hover:scale-[1.01]
                  "
                />

                {/* Bottom Fade */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent sm:h-16 md:h-24"
                  aria-hidden="true"
                />
              </div>
            </CardContent>
          </Card>

          {/* Product Badge */}
          <div className="absolute -bottom-4 left-1/2 z-20 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 sm:-bottom-5 md:-bottom-6">
            <div className="flex max-w-full items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-[10px] font-bold text-gray-700 shadow-lg shadow-gray-900/10 sm:px-4 sm:py-2 sm:text-xs md:px-5 md:py-2.5 md:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-blue-700 sm:h-2.5 sm:w-2.5" />

              <span className="truncate">
                Modern School Management System
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}