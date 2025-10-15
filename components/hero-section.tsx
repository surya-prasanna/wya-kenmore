"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      setMousePosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#F5F5DC] pt-20 px-4 sm:px-6 lg:px-8 border-b-6 border-black relative overflow-hidden">
      <div
        className="absolute top-20 left-10 w-32 h-32 border-6 border-black rotate-12 hidden lg:block transition-all duration-1000"
        style={{
          animation: "fadeInUp 1s ease-out 0.2s both, float 6s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-20 right-20 w-40 h-40 rounded-full border-6 border-black hidden lg:block transition-all duration-1000"
        style={{
          animation: "fadeInUp 1s ease-out 0.4s both, float 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/2 right-10 w-24 h-24 border-6 border-black -rotate-6 hidden lg:block transition-all duration-1000"
        style={{
          animation: "fadeInUp 1s ease-out 0.6s both, float 7s ease-in-out infinite",
        }}
      />

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        <div className="text-center space-y-8">
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase leading-[0.9] tracking-tighter rotate-1 inline-block transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            MAKING EDUCATION
            <br />
            POLICY ACCESSIBLE
          </h1>

          <div
            className={`inline-block bg-[#FFED00] border-6 border-black brutalist-shadow-lg p-4 sm:p-6 md:p-8 max-w-3xl -rotate-1 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              animation: "breathe 3s ease-in-out infinite",
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) rotate(-1deg)`,
              transition: "transform 0.3s ease-out",
            }}
          >
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
              Student-led advocacy fighting{" "}
              <span className="bg-[#FF006E] px-2 py-1 inline-block rotate-1 transition-all hover:scale-110 hover:rotate-3">
                budget cuts
              </span>{" "}
              in Northshore School District
            </p>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center pt-8 transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <a
              href="#calculator"
              className="w-full sm:w-auto px-6 sm:px-8 py-4 sm:py-5 bg-[#FF006E] border-4 border-black brutalist-shadow text-lg sm:text-xl font-bold uppercase hover:translate-y-2 hover:shadow-none transition-all hover:scale-105 active:scale-95 text-center"
            >
              UNDERSTAND LEVIES →
            </a>
            <a
              href="#action"
              className="w-full sm:w-auto px-6 sm:px-8 py-4 sm:py-5 bg-[#00D9FF] border-4 border-black brutalist-shadow text-lg sm:text-xl font-bold uppercase hover:translate-y-2 hover:shadow-none transition-all hover:scale-105 active:scale-95 text-center"
            >
              TAKE ACTION NOW →
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(12deg);
          }
          50% {
            transform: translateY(-20px) rotate(12deg);
          }
        }

        @keyframes breathe {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
    </section>
  )
}
