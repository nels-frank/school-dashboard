import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SmallTitle from "./small-title";

export default function HeroSection() {
  return (
    <section className="relative flex w-full items-center overflow-hidden bg-gradient-to-br from-background via-background to-blue-50/70 py-10 sm:py-10 md:py-10 lg:min-h-[88vh] lg:py-10">
      {/* Decorative background elements */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          {/* Label */}
          <SmallTitle title="Smart School Management" />

          {/* Main Heading */}
          <h1 className="mt-2 max-w-5xl text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:mt-3 sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem]">
            Manage Your School
            <span className="block text-blue-700">
              With Confidence
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-3xl text-base font-extrabold leading-7 text-muted-foreground sm:mt-7 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
            A powerful all-in-one school management platform that brings
            students, teachers, administrators, academics, results, and daily
            school operations together in one simple and secure system.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Button
              size="lg"
              className="h-13 w-full rounded-full bg-blue-700 px-7 text-base font-extrabold shadow-lg shadow-blue-700/20 transition-all duration-300 hover:bg-blue-800 hover:shadow-xl hover:shadow-blue-700/30 sm:w-auto sm:px-8 sm:text-lg"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-13 w-full rounded-full border-2 px-7 text-base font-extrabold transition-all duration-300 hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700 sm:w-auto sm:px-8 sm:text-lg"
            >
              Explore Features
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Trust / Feature Indicators */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-bold text-muted-foreground sm:mt-10 sm:gap-x-7 sm:text-base">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-700" />
              <span>Easy to Use</span>
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-700" />
              <span>Secure</span>
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-700" />
              <span>Built to Scale</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}