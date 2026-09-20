import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import Link from "next/link"
import Logo from "../logo"

export default function SiteFooter() {
  return (
    <footer className="w-full overflow-hidden bg-blue-700 text-white">
      {/* Main Footer */}
      <div
        className="
          mx-auto w-full max-w-7xl
          px-4 py-4
          sm:px-6 sm:py-10
          md:px-8 md:py-10
          lg:px-10 lg:py-10
        "
      >
        <div
          className="
            grid grid-cols-1 gap-6
            sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14
            lg:grid-cols-4 lg:gap-12
            xl:gap-16
          "
        >
          {/* Brand */}
          <div
            className="
              space-y-6
              sm:col-span-2
              lg:col-span-1
            "
          >
            <Logo variant="dark" />

            <p
              className="
                max-w-xl
                text-base text-justify font-bold
                leading-7 text-white/95
                sm:text-lg sm:leading-6
              "
            >
              A modern school management platform designed to simplify
              student management, academics, communication, results,
              finance, and everyday school operations.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1 sm:gap-4">
              <Link
                href="#"
                aria-label="X"
                className="
                  flex h-12 w-12 items-center justify-center
                  rounded-full bg-white
                  shadow-md
                  transition-all duration-300
                  hover:scale-110 hover:shadow-lg
                  sm:h-13 sm:w-13
                "
              >
                <FaXTwitter className="h-5 w-5 text-blue-700 sm:h-6 sm:w-6" />
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="
                  flex h-12 w-12 items-center justify-center
                  rounded-full bg-white
                  shadow-md
                  transition-all duration-300
                  hover:scale-110 hover:shadow-lg
                  sm:h-13 sm:w-13
                "
              >
                <FaInstagram className="h-5 w-5 text-blue-700 sm:h-6 sm:w-6" />
              </Link>

              <Link
                href="#"
                aria-label="LinkedIn"
                className="
                  flex h-12 w-12 items-center justify-center
                  rounded-full bg-white
                  shadow-md
                  transition-all duration-300
                  hover:scale-110 hover:shadow-lg
                  sm:h-13 sm:w-13
                "
              >
                <FaLinkedin className="h-5 w-5 text-blue-700 sm:h-6 sm:w-6" />
              </Link>

              <Link
                href="#"
                aria-label="YouTube"
                className="
                  flex h-12 w-12 items-center justify-center
                  rounded-full bg-white
                  shadow-md
                  transition-all duration-300
                  hover:scale-110 hover:shadow-lg
                  sm:h-13 sm:w-13
                "
              >
                <FaYoutube className="h-5 w-5 text-blue-700 sm:h-6 sm:w-6" />
              </Link>
            </div>
          </div>
          {/* Platform */}
          <div className="ml-10 sm:ml-0">
            <h3 className="text-2xl font-extrabold sm:text-2xl">
              Platform
            </h3>
            <nav className="flex flex-col text-xl">
              <Link href="#features" className="transition-colors hover:text-white" > 
              Features 
              </Link> 
              <Link href="pricing" className="transition-colors hover:text-white" > 
              Pricing 
              </Link> 
              <Link href="#dashboard" className="transition-colors hover:text-white" > 
              Dashboard 
              </Link> 
              <Link href="#" className="transition-colors hover:text-white" > 
              Student Management 
              </Link> 
              <Link href="#" className="transition-colors hover:text-white" > 
              Academic Management 
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div className="ml-10 sm:ml-0">
            <h3 className="text-2xl font-extrabold sm:text-2xl">
              Resources
            </h3>

            <nav className="flex flex-col text-xl">
              <Link href="#" className="transition-colors hover:text-white" > 
              the Platform 
              </Link> 
              <Link href="#" className="transition-colors hover:text-white" > 
              Frequently Asked Questions 
              </Link> 
              <Link href="#" className="transition-colors hover:text-white" > 
              Support 
              </Link> 
              <Link href="#contact" className="transition-colors hover:text-white" > 
              Contact Us 
              </Link> 
              <Link href="/school-onboarding" className="transition-colors hover:text-white" > 
              School Admin 
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="ml-10 sm:ml-0">
            <h3 className="text-2xl font-extrabold sm:text-2xl">
              Get In Touch
            </h3>
            <div>
              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-6 w-6 shrink-0" />

                <span
                  className="
                    break-all
                    text-base font-bold
                    leading-7 text-white/95
                    sm:text-lg
                  "
                >
                  frankadzua@gmail.com
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-6 w-6 shrink-0" />

                <span
                  className="
                    text-base font-bold
                    leading-7 text-white/95
                    sm:text-lg
                  "
                >
                  +234 706 665 2626
                </span>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-6 w-6 shrink-0" />

                <span
                  className="
                    text-base font-bold
                    leading-7 text-white/95
                    sm:text-lg
                  "
                >
                  Abuja, Nigeria
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div
          className="
            mx-auto flex w-full max-w-7xl
            flex-col items-center
            gap-5
            px-4 py-7
            text-center
            sm:px-6
            md:px-8
            lg:flex-row lg:justify-between
            lg:px-10
          "
        >
          <p
            className="
              max-w-2xl
              text-sm font-bold
              leading-6 text-white/80
              sm:text-base sm:leading-7
            "
          >
            © {new Date().getFullYear()} Modern School Management System.
            All rights reserved.
          </p>

          <div
            className="
              flex flex-wrap
              justify-center gap-x-6 gap-y-3
              text-sm font-bold
              text-white/80
              sm:text-base
            "
          >
            <Link
              href="#"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}