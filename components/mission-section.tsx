"use client"

import { BookOpen, Users, Target } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function MissionSection() {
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

  const values = [
    {
      icon: BookOpen,
      title: "EDUCATION",
      description: "Fighting budget cuts that negatively impact student learning and opportunities",
      color: "border-l-[#FFED00]",
    },
    {
      icon: Users,
      title: "COMMUNITY",
      description: "Working with administrators, school board, students, and families",
      color: "border-l-[#FF006E]",
    },
    {
      icon: Target,
      title: "IMPACT",
      description: "Creating real change through advocacy, education, and legislative action",
      color: "border-l-[#00D9FF]",
    },
  ]

  return (
    <section ref={sectionRef} id="mission" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F5DC]">
      <div className="max-w-[1400px] mx-auto">
        <div
          className={`grid md:grid-cols-[60%_40%] gap-0 border-4 border-black brutalist-shadow-lg transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left Column - Cream */}
          <div className="bg-[#F5F5DC] p-8 sm:p-12 border-r-0 md:border-r-4 border-black">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-6 leading-tight">OUR MISSION</h2>
            <p className="text-lg sm:text-xl leading-relaxed mb-8">
              Our youth's education is being negatively impacted by budget cuts affecting Northshore School District.
              WYA Kenmore works with administrators, school board members, students, and community to better our school
              system.
            </p>
            <p className="text-lg sm:text-xl leading-relaxed">
              We believe that every student deserves access to quality education, regardless of their background.
              Through advocacy, education, and direct action, we're fighting to protect and improve our schools.
            </p>
          </div>

          {/* Right Column - Yellow */}
          <div className="bg-[#FFED00] p-8 sm:p-12 flex items-center">
            <div>
              <p className="text-2xl sm:text-3xl font-bold leading-tight">
                Student voices matter in education policy decisions.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`bg-white border-4 border-black brutalist-shadow p-6 hover:translate-y-2 hover:shadow-none transition-all duration-300 border-l-8 ${value.color} hover:scale-105 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : "0ms",
              }}
            >
              <value.icon size={48} className="mb-4 transition-transform hover:scale-110" strokeWidth={2.5} />
              <h3 className="text-2xl font-black uppercase mb-3">{value.title}</h3>
              <p className="text-base leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
