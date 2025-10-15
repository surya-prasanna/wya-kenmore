"use client"

import { useState, useEffect } from "react"
import { Calculator, Plus, Minus } from "lucide-react"

export function LevyCalculator() {
  const [homeValue, setHomeValue] = useState(500000)
  const [results, setResults] = useState({
    annual: "0.00",
    monthly: "0.00",
    daily: "0.00",
    breakdown: {
      teachers: "0.00",
      specialEd: "0.00",
      arts: "0.00",
      transport: "0.00",
    },
  })
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    calculateLevyCost(homeValue)
  }, [homeValue])

  function calculateLevyCost(value: number) {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)

    const epLevyRate = 0.00034
    const epAnnual = value * epLevyRate

    const techLevyRate = 0.00023
    const techAnnual = value * techLevyRate

    const totalAnnual = epAnnual + techAnnual
    const monthlyTotal = totalAnnual / 12
    const dailyTotal = totalAnnual / 365

    setResults({
      annual: totalAnnual.toFixed(2),
      monthly: monthlyTotal.toFixed(2),
      daily: dailyTotal.toFixed(2),
      breakdown: {
        teachers: (totalAnnual * 0.65).toFixed(2),
        specialEd: (totalAnnual * 0.15).toFixed(2),
        arts: (totalAnnual * 0.1).toFixed(2),
        transport: (totalAnnual * 0.1).toFixed(2),
      },
    })
  }

  const adjustHomeValue = (amount: number) => {
    setHomeValue((prev) => Math.max(0, prev + amount))
  }

  const breakdownData = [
    { label: "Teacher Salaries", amount: results.breakdown.teachers, percentage: 65, color: "bg-[#FFED00]" },
    { label: "Special Education", amount: results.breakdown.specialEd, percentage: 15, color: "bg-[#FF006E]" },
    { label: "Arts & Athletics", amount: results.breakdown.arts, percentage: 10, color: "bg-[#00D9FF]" },
    { label: "Transportation", amount: results.breakdown.transport, percentage: 10, color: "bg-[#BFFF00]" },
  ]

  return (
    <section
      id="calculator"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#00D9FF] border-y-6 border-black"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase mb-4 leading-tight inline-flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
              <Calculator size={48} strokeWidth={3} className="animate-bounce sm:w-16 sm:h-16" />
              CALCULATE YOUR COST
            </h2>
          </div>

          {/* Calculator Card */}
          <div className="bg-white border-4 sm:border-6 border-black brutalist-shadow-lg p-4 sm:p-8 lg:p-12 transition-all duration-300 hover:brutalist-shadow-xl">
            <div className="mb-6 sm:mb-8">
              <label htmlFor="homeValue" className="block text-lg sm:text-xl font-bold uppercase mb-3 sm:mb-4">
                Enter Your Home Value
              </label>
              <div className="flex flex-col gap-3 sm:gap-2">
                {/* Input */}
                <input
                  id="homeValue"
                  type="number"
                  value={homeValue}
                  onChange={(e) => setHomeValue(Number(e.target.value))}
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 text-xl sm:text-2xl font-bold border-4 border-black focus:border-[#FFED00] focus:outline-none font-mono transition-all"
                  min="0"
                  step="10000"
                />

                {/* Buttons - horizontal layout on mobile, better for touch */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  <button
                    onClick={() => adjustHomeValue(-100000)}
                    className="px-3 py-3 sm:py-2 bg-[#FF006E] border-4 border-black font-bold hover:translate-y-1 transition-all active:scale-95 min-h-[44px] flex flex-col items-center justify-center"
                    aria-label="Decrease by $100,000"
                  >
                    <Minus size={18} strokeWidth={3} />
                    <span className="text-xs font-bold">100K</span>
                  </button>
                  <button
                    onClick={() => adjustHomeValue(-50000)}
                    className="px-3 py-3 sm:py-2 bg-[#FF006E] border-4 border-black font-bold hover:translate-y-1 transition-all active:scale-95 min-h-[44px] flex flex-col items-center justify-center"
                    aria-label="Decrease by $50,000"
                  >
                    <Minus size={18} strokeWidth={3} />
                    <span className="text-xs font-bold">50K</span>
                  </button>
                  <button
                    onClick={() => adjustHomeValue(-10000)}
                    className="px-3 py-3 sm:py-2 bg-[#FF006E] border-4 border-black font-bold hover:translate-y-1 transition-all active:scale-95 min-h-[44px] flex flex-col items-center justify-center"
                    aria-label="Decrease by $10,000"
                  >
                    <Minus size={18} strokeWidth={3} />
                    <span className="text-xs font-bold">10K</span>
                  </button>
                  <button
                    onClick={() => adjustHomeValue(10000)}
                    className="px-3 py-3 sm:py-2 bg-[#BFFF00] border-4 border-black font-bold hover:translate-y-1 transition-all active:scale-95 min-h-[44px] flex flex-col items-center justify-center"
                    aria-label="Increase by $10,000"
                  >
                    <Plus size={18} strokeWidth={3} />
                    <span className="text-xs font-bold">10K</span>
                  </button>
                  <button
                    onClick={() => adjustHomeValue(50000)}
                    className="px-3 py-3 sm:py-2 bg-[#BFFF00] border-4 border-black font-bold hover:translate-y-1 transition-all active:scale-95 min-h-[44px] flex flex-col items-center justify-center"
                    aria-label="Increase by $50,000"
                  >
                    <Plus size={18} strokeWidth={3} />
                    <span className="text-xs font-bold">50K</span>
                  </button>
                  <button
                    onClick={() => adjustHomeValue(100000)}
                    className="px-3 py-3 sm:py-2 bg-[#BFFF00] border-4 border-black font-bold hover:translate-y-1 transition-all active:scale-95 min-h-[44px] flex flex-col items-center justify-center"
                    aria-label="Increase by $100,000"
                  >
                    <Plus size={18} strokeWidth={3} />
                    <span className="text-xs font-bold">100K</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div
                className={`bg-[#FFED00] border-4 border-black p-4 sm:p-6 text-center transition-all duration-300 hover:scale-105 hover:rotate-1 ${
                  isAnimating ? "scale-110" : ""
                }`}
              >
                <div className="text-xs sm:text-sm font-bold uppercase mb-2">Annual Cost</div>
                <div className="text-2xl sm:text-3xl font-black font-mono">${results.annual}</div>
              </div>
              <div
                className={`bg-[#FF006E] border-4 border-black p-4 sm:p-6 text-center transition-all duration-300 hover:scale-105 hover:rotate-1 ${
                  isAnimating ? "scale-110" : ""
                }`}
              >
                <div className="text-xs sm:text-sm font-bold uppercase mb-2">Monthly Cost</div>
                <div className="text-2xl sm:text-3xl font-black font-mono">${results.monthly}</div>
              </div>
              <div
                className={`bg-[#00D9FF] border-4 border-black p-4 sm:p-6 text-center transition-all duration-300 hover:scale-105 hover:rotate-1 ${
                  isAnimating ? "scale-110" : ""
                }`}
              >
                <div className="text-xs sm:text-sm font-bold uppercase mb-2">Daily Cost</div>
                <div className="text-2xl sm:text-3xl font-black font-mono">${results.daily}</div>
              </div>
            </div>

            <div className="bg-[#BFFF00] border-4 border-black p-3 sm:p-4 mb-6 sm:mb-8 text-center transition-all hover:scale-105">
              <p className="text-base sm:text-lg font-bold">Less than a coffee per day!</p>
            </div>

            {/* Breakdown Visualization */}
            <div className="mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-black uppercase mb-3 sm:mb-4">WHERE THE MONEY GOES</h3>

              <div className="flex h-12 sm:h-16 border-4 border-black mb-4 sm:mb-6 overflow-hidden">
                {breakdownData.map((item, index) => (
                  <div
                    key={item.label}
                    className={`${item.color} flex items-center justify-center font-bold text-xs sm:text-sm ${
                      index < breakdownData.length - 1 ? "border-r-4 border-black" : ""
                    } transition-all duration-500 hover:brightness-110`}
                    style={{
                      width: `${item.percentage}%`,
                      animation: `slideIn 0.6s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    {item.percentage}%
                  </div>
                ))}
              </div>

              <div className="space-y-2 sm:space-y-3">
                {breakdownData.map((item, index) => (
                  <div
                    key={item.label}
                    className="flex justify-between items-center border-4 border-black p-3 sm:p-4 bg-white transition-all hover:translate-x-2 hover:brutalist-shadow"
                    style={{
                      animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`w-5 h-5 sm:w-6 sm:h-6 ${item.color} border-2 border-black flex-shrink-0`} />
                      <span className="font-bold text-sm sm:text-base">{item.label}</span>
                    </div>
                    <span className="font-black font-mono text-lg sm:text-xl">${item.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warning Box */}
            <div className="bg-red-500 border-4 border-black p-4 sm:p-6 transition-all hover:scale-105 hover:-rotate-1">
              <h4 className="text-lg sm:text-xl font-black uppercase mb-2 sm:mb-3">WITHOUT THIS LEVY:</h4>
              <ul className="space-y-1 sm:space-y-2 text-sm sm:text-lg">
                <li>• Class sizes increase to 35+ students</li>
                <li>• Arts and music programs eliminated</li>
                <li>• Reduced support for special education</li>
                <li>• Cuts to athletics and extracurriculars</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
