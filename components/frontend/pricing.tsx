"use client"

import { useState } from "react"
import { Check, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import SectionHeader from "./section-header"

const features = [
  "Complete Student Management System",
  "Parent-Teacher Communication Platform",
  "Attendance Tracking System",
  "24/7 Customer Support",
  "Academic & Examination Tools",
  "Basic Financial Management",
  "Real-time Notifications",
  "Regular System Updates",
]

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"termly" | "yearly">(
    "termly"
  )

  const termlyPrice = 2000
  const yearlyPrice = termlyPrice * 3

  const displayPrice =
    billingPeriod === "termly" ? termlyPrice : yearlyPrice

  return (
   <section className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-gradient-to-br from-background via-background to-blue-50/70 py-8 sm:py-8 md:py-8 lg:min-h-[88vh] lg:py-8">
      {/* Decorative background elements */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        aria-hidden="true"
      />
      <div
        className="
          mx-auto w-full max-w-7xl
          px-4
          sm:px-6
          md:px-8
          lg:px-10
        "
      >
        {/* Section Header */}
        <SectionHeader
          title="Simple Pricing"
          heading="Affordable School Management"
          description="Simple and transparent pricing designed for schools in Nigeria. Pay per student and get access to the complete school management platform."
        />

        {/* Billing Toggle */}
        <div className="mt-6 flex justify-center sm:mt-6">
          <div
            className="
              flex items-center gap-1
              rounded-xl border border-gray-200
              bg-white p-1.5 shadow-sm
            "
          >
            <button
              type="button"
              onClick={() => setBillingPeriod("termly")}
              className={`
                min-h-11 rounded-lg px-5 py-2.5
                text-sm font-extrabold
                transition-all
                sm:px-6 sm:text-base
                ${
                  billingPeriod === "termly"
                    ? "bg-blue-700 text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              Per Term
            </button>

            <button
              type="button"
              onClick={() => setBillingPeriod("yearly")}
              className={`
                min-h-11 rounded-lg px-5 py-2.5
                text-sm font-extrabold
                transition-all
                sm:px-6 sm:text-base
                ${
                  billingPeriod === "yearly"
                    ? "bg-blue-700 text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              Annually
            </button>
          </div>
        </div>

        {/* Pricing Card */}
        <div className="mx-auto mt-2 max-w-5xl sm:mt-2">
          <div
            className="
              overflow-hidden
              rounded-3xl
              border border-blue-100
              bg-white
              shadow-xl shadow-blue-900/10
            "
          >
            {/* Top Accent */}
            <div className="h-1.5 w-full bg-blue-700" />

            <div className="p-5 sm:p-6 md:p-6 lg:p-6">
              {/* LANDSCAPE ON TABLET/DESKTOP */}
              <div
                className="
                  grid gap-8
                  md:grid-cols-2
                  md:gap-10
                  lg:gap-14
                "
              >
                {/* LEFT — PLAN & PRICE */}
                <div className="flex flex-col">
                  <div>
                    {/* Title */}
                    <h2
                      className="
                        text-2xl font-extrabold
                        tracking-tight text-gray-900
                        sm:text-3xl
                      "
                    >
                      Complete School Management
                    </h2>

                    {/* Description */}
                    <p
                      className="
                        mt-3
                        text-base font-bold
                        leading-7 text-gray-600
                        sm:text-lg sm:leading-8
                      "
                    >
                      Everything your school needs to manage students,
                      academics, communication, finance, and daily operations.
                    </p>
                  </div>

                  {/* Price Box */}
                  <div
                    className="
                      mt-7 rounded-2xl
                      border border-blue-100
                      bg-gradient-to-br
                      from-blue-50 to-indigo-50
                      p-5 text-center
                      sm:p-7
                    "
                  >
                    <p
                      className="
                        text-sm font-extrabold
                        uppercase tracking-wide
                        text-blue-700
                      "
                    >
                      Per-Student Pricing
                    </p>

                    <div className="mt-3">
                      <span
                        className="
                          text-5xl font-extrabold
                          tracking-tight text-gray-900
                          sm:text-6xl
                        "
                      >
                        ₦{displayPrice.toLocaleString()}
                      </span>
                    </div>

                    <p
                      className="
                        mt-2
                        text-base font-bold
                        text-gray-600
                        sm:text-lg
                      "
                    >
                      {billingPeriod === "termly"
                        ? "per student / term"
                        : "per student / year"}
                    </p>

                    {billingPeriod === "yearly" && (
                      <div className="mt-4">
                        <p className="text-sm font-extrabold text-gray-700">
                          ₦2,000 × 3 terms = ₦6,000
                        </p>

                        <p className="mt-1 text-sm font-bold text-blue-700">
                          per student / year
                        </p>
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  
                </div>

                {/* RIGHT — FEATURES */}
                <div
                  className="
                    border-t border-gray-200
                    pt-8
                    md:border-l md:border-t-0
                    md:pl-8 md:pt-0
                    lg:pl-10
                  "
                >
                  <h3
                    className="
                      mb-5
                      text-lg font-extrabold
                      text-gray-900
                      sm:text-xl
                    "
                  >
                    Everything you need included
                  </h3>

                  <div
                    className="
                      grid grid-cols-1
                      gap-2
                      lg:grid-cols-2
                      lg:gap-x-5
                    "
                  >
                    {features.map((feature) => (
                      <div
                        key={feature}
                        className="
                          flex items-start gap-3
                          rounded-lg px-2 py-2
                        "
                      >
                        <div
                          className="
                            flex h-6 w-6 shrink-0
                            items-center justify-center
                            rounded-full bg-blue-700
                          "
                        >
                          <Check className="h-4 w-4 text-white" />
                        </div>

                        <span
                          className="
                            text-sm font-bold
                            leading-6 text-gray-700
                            sm:text-base
                          "
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-center">
                    <Button
                      className="
                min-h-11 rounded-lg px-5 py-2.5
                text-sm font-extrabold
                transition-all
                sm:px-6 sm:text-base"
                    >
                      Get Started
                    </Button>
                    </div>

                    <div>
                    <p
                      className="
                        mt-3 text-center
                        text-sm font-bold
                        leading-6 text-gray-500
                        sm:text-base
                      "
                    >
                      Simple pricing • Pay per student •
                      All core features included
                    </p>
                  </div>
            </div>
          </div>
        </div>

        {/* Bottom Information */}
        <div className="mx-auto mt-8 max-w-3xl text-center sm:mt-10">
          <p
            className="
              text-sm font-bold
              leading-6 text-gray-600
              sm:text-base
            "
          >
            Need a custom solution for a large institution?{" "}
            <a
              href="#contact"
              className="
                font-extrabold
                text-blue-700
                hover:text-blue-800
              "
            >
              Contact us for a tailored solution.
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}