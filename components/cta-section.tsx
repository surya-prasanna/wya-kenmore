"use client"

import { useEffect, useRef, useState } from "react"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative h-[400px] sm:h-[500px] border-y-6 border-black overflow-hidden">
      <div className="absolute inset-0 flex">
        <div
          className={`w-1/2 bg-[#FFED00] transition-all duration-1000 ${
            isVisible ? "translate-x-0" : "-translate-x-full"
          }`}
        />
        <div
          className={`w-1/2 bg-[#FF006E] transition-all duration-1000 ${
            isVisible ? "translate-x-0" : "translate-x-full"
          }`}
        />
      </div>

      {/* Diagonal Line */}
      <div
        className="absolute inset-0 border-r-6 border-black origin-center"
        style={{
          transform: "rotate(-15deg) scaleX(2)",
          left: "50%",
        }}
      />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <h2
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase mb-8 leading-tight max-w-4xl transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          READY TO MAKE A DIFFERENCE?
        </h2>

        <div
          className={`flex flex-col sm:flex-row gap-6 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="#action"
            className="px-10 py-6 bg-white border-6 border-black brutalist-shadow-lg text-2xl font-black uppercase hover:translate-y-2 hover:shadow-none transition-all hover:scale-105 active:scale-95"
          >
            JOIN US
          </a>
          <a
            href="https://wayouth.org"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-6 bg-[#00D9FF] border-6 border-black brutalist-shadow-lg text-2xl font-black uppercase hover:translate-y-2 hover:shadow-none transition-all hover:scale-105 active:scale-95"
          >
            VIEW CALENDAR
          </a>
        </div>
      </div>
    </section>
  )
}
