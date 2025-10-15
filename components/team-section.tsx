"use client"

import { useEffect, useRef, useState } from "react"

export function TeamSection() {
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

  const team = [
    { name: "Will Kinzer", role: "Co-Founder & Advocacy Lead" },
    { name: "Kate Sharf", role: "Co-Founder & Communications" },
    { name: "Rumaysa Farukh", role: "Community Outreach" },
    { name: "Surya Prasanna", role: "Research & Policy" },
    { name: "Mya Al-Shabani", role: "Events & Organizing" },
  ]

  return (
    <section ref={sectionRef} id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F5DC]">
      <div className="max-w-[1400px] mx-auto">
        <h2
          className={`text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-12 text-center leading-tight -rotate-1 inline-block w-full transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          OUR TEAM
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={member.name}
              className={`bg-white border-6 border-black brutalist-shadow-lg hover:rotate-1 hover:translate-y-2 hover:shadow-none transition-all duration-300 hover:scale-105 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transform: `rotate(${index % 2 === 0 ? "-0.5deg" : "0.5deg"})`,
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              {/* Photo Placeholder */}
              <div className="aspect-square bg-gradient-to-br from-[#FFED00] to-[#FF006E] border-b-6 border-black flex items-center justify-center transition-all hover:brightness-110">
                <div className="text-8xl font-black text-white transition-transform hover:scale-110">
                  {member.name.charAt(0)}
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-2xl font-black uppercase mb-2 leading-tight">{member.name}</h3>
                <p className="text-base font-bold">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
