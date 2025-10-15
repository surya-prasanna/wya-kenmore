"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function LevyExplainer() {
  const [expandedLevy, setExpandedLevy] = useState<string | null>(null)

  const levies = [
    {
      id: "ep-levy",
      title: "Educational Programs & Operations Levy",
      status: "ON BALLOT FEB 2025",
      statusColor: "bg-[#BFFF00]",
      amount: "$125 MILLION",
      bgColor: "bg-[#FFED00]",
      breakdown: [
        { category: "Teacher & Staff Salaries", percentage: 65 },
        { category: "Special Education Services", percentage: 15 },
        { category: "Arts & Athletics", percentage: 10 },
        { category: "Transportation", percentage: 10 },
      ],
      ifItFails: [
        "Elimination of 150+ teaching positions",
        "Increased class sizes across all grade levels",
        "Reduced support for students with special needs",
        "Cuts to music, art, and drama programs",
        "Limited transportation services",
      ],
    },
    {
      id: "tech-levy",
      title: "Technology & Capital Levy",
      status: "ON BALLOT FEB 2025",
      statusColor: "bg-[#00D9FF]",
      amount: "$85 MILLION",
      bgColor: "bg-[#FF006E]",
      breakdown: [
        { category: "Technology Infrastructure", percentage: 40 },
        { category: "Devices & Equipment", percentage: 30 },
        { category: "Building Improvements", percentage: 20 },
        { category: "Safety & Security", percentage: 10 },
      ],
      ifItFails: [
        "Outdated technology and devices",
        "Limited access to digital learning tools",
        "Deferred building maintenance and repairs",
        "Reduced security infrastructure",
        "Inability to support modern curriculum",
      ],
    },
  ]

  return (
    <section id="levies" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F5DC]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-12 text-center leading-tight">
          UNDERSTAND THE LEVIES
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {levies.map((levy) => (
            <div
              key={levy.id}
              className={`${levy.bgColor} border-6 border-black brutalist-shadow-lg transition-all duration-300 hover:translate-y-2 hover:shadow-none hover:scale-105`}
            >
              <div className="p-8">
                {/* Header */}
                <div className="mb-6">
                  <div
                    className={`inline-block ${levy.statusColor} border-4 border-black px-4 py-2 font-black text-sm mb-4`}
                  >
                    {levy.status}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase leading-tight mb-3">{levy.title}</h3>
                  <div className="text-4xl sm:text-5xl font-black font-mono">{levy.amount}</div>
                </div>

                {/* Breakdown */}
                <div className="mb-6">
                  <h4 className="text-xl font-black uppercase mb-4">WHERE THE MONEY GOES</h4>
                  <div className="space-y-3">
                    {levy.breakdown.map((item) => (
                      <div
                        key={item.category}
                        className="bg-white border-4 border-black p-3 transition-all hover:translate-x-2"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-sm">{item.category}</span>
                          <span className="font-black">{item.percentage}%</span>
                        </div>
                        <div className="h-3 bg-gray-200 border-2 border-black overflow-hidden">
                          <div
                            className="h-full bg-black transition-all duration-1000 ease-out"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setExpandedLevy(expandedLevy === levy.id ? null : levy.id)}
                  className="w-full bg-red-500 border-4 border-black p-4 font-black uppercase flex items-center justify-between transition-all duration-200 hover:translate-y-1 hover:bg-red-600 active:scale-95"
                >
                  <span>IF IT FAILS</span>
                  <div className={`transition-transform duration-300 ${expandedLevy === levy.id ? "rotate-180" : ""}`}>
                    <ChevronDown size={24} />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    expandedLevy === levy.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="bg-white border-4 border-black border-t-0 p-6">
                    <ul className="space-y-2">
                      {levy.ifItFails.map((consequence, index) => (
                        <li
                          key={index}
                          className="text-base leading-relaxed transition-all hover:translate-x-2"
                          style={{
                            animation:
                              expandedLevy === levy.id ? `fadeInUp 0.3s ease-out ${index * 0.05}s both` : "none",
                          }}
                        >
                          • {consequence}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
