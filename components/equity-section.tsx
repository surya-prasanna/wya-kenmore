"use client"

import { useEffect, useRef, useState } from "react"

export function EquitySection() {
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
    <section
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FF006E] border-y-6 border-black relative overflow-hidden"
    >
      <div
        className="absolute top-10 right-10 w-24 h-24 border-6 border-black rotate-45 opacity-20 transition-all duration-1000"
        style={{
          animation: isVisible ? "float 6s ease-in-out infinite" : "none",
        }}
      />
      <div
        className="absolute bottom-10 left-10 w-32 h-32 rounded-full border-6 border-black opacity-20 transition-all duration-1000"
        style={{
          animation: isVisible ? "float 8s ease-in-out 1s infinite" : "none",
        }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div
          className={`max-w-4xl mx-auto bg-white border-6 border-black brutalist-shadow-lg p-8 sm:p-12 -rotate-1 transition-all duration-1000 hover:scale-105 hover:-rotate-2 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-6 leading-tight">
            COMMITMENT TO RACIAL EQUITY
          </h2>
          <p className="text-lg sm:text-xl leading-relaxed mb-6">
            Youth of Kenmore face varying circumstances based on skin color, language, and economic background. Many
            low-income families miss opportunities.
          </p>
          <p className="text-lg sm:text-xl leading-relaxed">
            We provide <strong>multilingual leadership opportunities</strong>, <strong>free/low-cost activities</strong>
            , and meet in <strong>transit-accessible locations</strong> to bring diverse youth voices to decision-making
            spaces.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(45deg);
          }
          50% {
            transform: translateY(-20px) rotate(45deg);
          }
        }
      `}</style>
    </section>
  )
}
