"use client";

import SmallTitle from "./small-title";

const technologies = [
  {
    name: "Next.js",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/nextdotjs.svg",
  },
  {
    name: "React",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/react.svg",
  },
  {
    name: "TypeScript",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/typescript.svg",
  },
  {
    name: "JavaScript",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/javascript.svg",
  },
  {
    name: "Node.js",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/nodedotjs.svg",
  },
  {
    name: "Express",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/express.svg",
  },
  {
    name: "Java",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/openjdk.svg",
  },
  {
    name: "PostgreSQL",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/postgresql.svg",
  },
  {
    name: "Prisma",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/prisma.svg",
  },
  {
    name: "Tailwind CSS",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/tailwindcss.svg",
  },
  {
    name: "GitHub",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/github.svg",
  },
  {
    name: "Vercel",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/vercel.svg",
  },
];

export default function LogoCloud() {
  const rollingTechnologies = [...technologies, ...technologies];

  return (
    <section
      className="
        relative w-full overflow-hidden
        bg-gradient-to-br from-background
        via-background to-blue-50/70
        py-6 sm:py-6 md:py-20 lg:py-8
      "
    >
      {/* Background Decoration */}
      <div
        className="
          pointer-events-none absolute -left-32 top-0
          h-64 w-64 rounded-full
          bg-blue-700/10 blur-3xl
          sm:h-80 sm:w-80
        "
      />

      <div
        className="
          pointer-events-none absolute -right-32 bottom-0
          h-64 w-64 rounded-full
          bg-blue-400/10 blur-3xl
          sm:h-80 sm:w-80
        "
      />

      <div
        className="
          relative mx-auto w-full max-w-7xl
          overflow-hidden
          px-4 sm:px-6 md:px-8 lg:px-10
        "
      >
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <SmallTitle title="Technology Stack" />

          <h2
            className="
              mt-3 text-2xl font-extrabold
              tracking-tight text-gray-900
              sm:text-3xl md:text-4xl
            "
          >
            Built With Modern Technologies
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-3xl
              text-sm font-bold leading-6
              text-muted-foreground
              sm:mt-6 sm:text-base sm:leading-7
              md:text-lg md:leading-8
            "
          >
            A powerful technology stack designed for performance, scalability,
            security, and a modern user experience.
          </p>
        </div>

        {/* Logo Cloud */}
        <div className="relative mt-10 w-full overflow-hidden sm:mt-12 md:mt-14">
          {/* Left Fade */}
          <div
            className="
              pointer-events-none absolute inset-y-0 left-0 z-10
              w-10 bg-gradient-to-r from-background to-transparent
              sm:w-16 md:w-24
            "
          />

          {/* Right Fade */}
          <div
            className="
              pointer-events-none absolute inset-y-0 right-0 z-10
              w-10 bg-gradient-to-l from-background to-transparent
              sm:w-16 md:w-24
            "
          />

          {/* Moving Track */}
          <div
            className="
              flex w-max
              motion-safe:animate-[logo-scroll_30s_linear_infinite]
              hover:[animation-play-state:paused]
            "
          >
            {rollingTechnologies.map((technology, index) => (
              <div
                key={`${technology.name}-${index}`}
                className="
                  flex shrink-0 flex-col items-center
                  px-2 sm:px-3 md:px-4
                "
              >
                {/* Icon */}
                <div
                  className="
                    flex h-14 w-14 items-center justify-center
                    rounded-xl bg-blue-700
                    shadow-md shadow-blue-700/20
                    transition-all duration-300
                    hover:-translate-y-1 hover:scale-105
                    sm:h-16 sm:w-16 sm:rounded-2xl
                    md:h-[72px] md:w-[72px]
                  "
                >
                  <img
                    src={technology.src}
                    alt={technology.name}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="
                      h-7 w-7 brightness-0 invert
                      sm:h-8 sm:w-8
                      md:h-9 md:w-9
                    "
                  />
                </div>

                {/* Name */}
                <span
                  className="
                    mt-3 whitespace-nowrap
                    text-xs font-bold text-gray-700
                    sm:mt-4 sm:text-sm md:text-base
                  "
                >
                  {technology.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes logo-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-track {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}