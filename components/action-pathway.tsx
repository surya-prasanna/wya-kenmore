"use client"

import { useState } from "react"
import { X, ArrowLeft, Clock, Calendar, Crown } from "lucide-react"

type TimeCommitment = "30min" | "1-3hours" | "leadership"
type Interest = "advocacy" | "education" | "organizing"

export function ActionPathway() {
  const [showQuiz, setShowQuiz] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [timeCommitment, setTimeCommitment] = useState<TimeCommitment | null>(null)
  const [interest, setInterest] = useState<Interest | null>(null)
  const [showResult, setShowResult] = useState(false)

  const pathways = [
    {
      id: "30min",
      icon: Clock,
      title: "30 MIN OR LESS",
      color: "border-[#BFFF00]",
      bgColor: "bg-[#BFFF00]",
      actions: [
        "✓ Sign up for email updates",
        "✓ Share levy info on social media",
        "✓ Talk to 3 friends about voting",
        "✓ Display a yard sign",
      ],
    },
    {
      id: "1-3hours",
      icon: Calendar,
      title: "1-3 HOURS/MONTH",
      color: "border-[#00D9FF]",
      bgColor: "bg-[#00D9FF]",
      actions: [
        "✓ Attend monthly meetings",
        "✓ Phone bank for levy support",
        "✓ Canvass neighborhoods",
        "✓ Write letters to the editor",
      ],
    },
    {
      id: "leadership",
      icon: Crown,
      title: "LEADERSHIP",
      color: "border-[#FF006E]",
      bgColor: "bg-[#FF006E]",
      actions: [
        "✓ Join the core team",
        "✓ Testify at school board meetings",
        "✓ Organize community events",
        "✓ Lead advocacy campaigns",
      ],
    },
  ]

  const getMatchedPathway = () => {
    if (timeCommitment === "30min") return pathways[0]
    if (timeCommitment === "1-3hours") return pathways[1]
    if (timeCommitment === "leadership") return pathways[2]

    if (interest === "advocacy") return pathways[2]
    if (interest === "education") return pathways[1]
    return pathways[0]
  }

  const startQuiz = () => {
    setShowQuiz(true)
    setCurrentQuestion(1)
    setTimeCommitment(null)
    setInterest(null)
    setShowResult(false)
  }

  const handleTimeCommitment = (value: TimeCommitment) => {
    setTimeCommitment(value)
    setCurrentQuestion(2)
  }

  const handleInterest = (value: Interest) => {
    setInterest(value)
    setShowResult(true)
  }

  const resetQuiz = () => {
    setShowQuiz(false)
    setCurrentQuestion(1)
    setTimeCommitment(null)
    setInterest(null)
    setShowResult(false)
  }

  return (
    <section id="action" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F5DC]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-4 text-center leading-tight">
          FIND YOUR PATHWAY
        </h2>
        <p className="text-xl sm:text-2xl text-center mb-12 font-bold">TO IMPACT</p>

        {/* Pathway Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {pathways.map((pathway, index) => (
            <div
              key={pathway.id}
              className={`bg-white border-6 ${pathway.color} brutalist-shadow-lg p-8 transition-all duration-300 hover:translate-y-2 hover:shadow-none hover:scale-105`}
              style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
              }}
            >
              <pathway.icon size={64} strokeWidth={2.5} className="mb-4" />
              <h3 className="text-2xl font-black uppercase mb-6 leading-tight">{pathway.title}</h3>
              <div className="space-y-3">
                {pathway.actions.map((action, index) => (
                  <div key={index} className="text-base font-medium transition-all hover:translate-x-2">
                    {action}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Start Quiz Button */}
        <div className="text-center">
          <button
            onClick={startQuiz}
            className="px-12 py-6 bg-[#FFED00] border-6 border-black brutalist-shadow-lg text-2xl font-black uppercase transition-all duration-300 hover:translate-y-2 hover:shadow-none hover:scale-105 active:scale-95"
          >
            TAKE THE QUIZ →
          </button>
        </div>
      </div>

      {/* Quiz Modal */}
      {showQuiz && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 transition-opacity duration-300"
          style={{ animation: "fadeIn 0.3s ease-out" }}
        >
          <div
            className="bg-white border-6 border-black max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            style={{ animation: "scaleIn 0.3s ease-out" }}
          >
            {/* Header */}
            <div className="bg-[#FFED00] border-b-6 border-black p-6 flex items-center justify-between">
              <button
                onClick={() => currentQuestion > 1 && !showResult && setCurrentQuestion(currentQuestion - 1)}
                className="flex items-center gap-2 font-bold uppercase transition-all duration-200 hover:opacity-70 hover:translate-x-1"
              >
                {currentQuestion > 1 && !showResult && (
                  <>
                    <ArrowLeft size={20} />
                    BACK
                  </>
                )}
              </button>
              <button
                onClick={resetQuiz}
                className="p-2 transition-all duration-200 hover:opacity-70 hover:rotate-90"
                aria-label="Close quiz"
              >
                <X size={32} strokeWidth={3} />
              </button>
            </div>

            {/* Progress Bar */}
            {!showResult && (
              <div className="h-4 bg-gray-200 border-b-4 border-black overflow-hidden">
                <div
                  className="h-full bg-[#FF006E] transition-all duration-500 ease-out"
                  style={{ width: `${(currentQuestion / 2) * 100}%` }}
                />
              </div>
            )}

            {/* Content */}
            <div className="p-8 sm:p-12">
              {!showResult ? (
                <>
                  {currentQuestion === 1 && (
                    <div style={{ animation: "fadeInUp 0.4s ease-out" }}>
                      <h3 className="text-3xl sm:text-4xl font-black uppercase mb-8 leading-tight">
                        How much time can you commit per month?
                      </h3>
                      <div className="space-y-4">
                        <button
                          onClick={() => handleTimeCommitment("30min")}
                          className="w-full p-6 bg-[#BFFF00] border-4 border-black brutalist-shadow text-xl font-bold uppercase text-left transition-all duration-200 hover:translate-y-1 hover:shadow-none active:scale-95 flex items-center gap-4"
                        >
                          <Clock size={32} strokeWidth={2.5} />
                          30 minutes or less
                        </button>
                        <button
                          onClick={() => handleTimeCommitment("1-3hours")}
                          className="w-full p-6 bg-[#00D9FF] border-4 border-black brutalist-shadow text-xl font-bold uppercase text-left transition-all duration-200 hover:translate-y-1 hover:shadow-none active:scale-95 flex items-center gap-4"
                        >
                          <Calendar size={32} strokeWidth={2.5} />
                          1-3 hours per month
                        </button>
                        <button
                          onClick={() => handleTimeCommitment("leadership")}
                          className="w-full p-6 bg-[#FF006E] border-4 border-black brutalist-shadow text-xl font-bold uppercase text-left transition-all duration-200 hover:translate-y-1 hover:shadow-none active:scale-95 flex items-center gap-4"
                        >
                          <Crown size={32} strokeWidth={2.5} />
                          Ready for leadership
                        </button>
                      </div>
                    </div>
                  )}

                  {currentQuestion === 2 && (
                    <div style={{ animation: "fadeInUp 0.4s ease-out" }}>
                      <h3 className="text-3xl sm:text-4xl font-black uppercase mb-8 leading-tight">
                        What interests you most?
                      </h3>
                      <div className="space-y-4">
                        <button
                          onClick={() => handleInterest("advocacy")}
                          className="w-full p-6 bg-[#FFED00] border-4 border-black brutalist-shadow text-xl font-bold uppercase text-left transition-all duration-200 hover:translate-y-1 hover:shadow-none active:scale-95"
                        >
                          Direct advocacy & speaking out
                        </button>
                        <button
                          onClick={() => handleInterest("education")}
                          className="w-full p-6 bg-[#00D9FF] border-4 border-black brutalist-shadow text-xl font-bold uppercase text-left transition-all duration-200 hover:translate-y-1 hover:shadow-none active:scale-95"
                        >
                          Educating the community
                        </button>
                        <button
                          onClick={() => handleInterest("organizing")}
                          className="w-full p-6 bg-[#FF006E] border-4 border-black brutalist-shadow text-xl font-bold uppercase text-left transition-all duration-200 hover:translate-y-1 hover:shadow-none active:scale-95"
                        >
                          Organizing & mobilizing
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ animation: "scaleIn 0.5s ease-out" }}>
                  {(() => {
                    const pathway = getMatchedPathway()
                    return (
                      <>
                        <div className="text-center mb-8">
                          <pathway.icon size={96} strokeWidth={2.5} className="mx-auto mb-4 animate-bounce" />
                          <h3 className="text-3xl sm:text-4xl font-black uppercase mb-4">YOUR PATHWAY:</h3>
                          <div
                            className={`inline-block ${pathway.bgColor} border-4 border-black px-6 py-3 text-2xl font-black`}
                          >
                            {pathway.title}
                          </div>
                        </div>

                        <div className="space-y-4 mb-8">
                          {pathway.actions.map((action, index) => (
                            <div
                              key={index}
                              className="bg-white border-4 border-black p-4 text-lg font-medium transition-all hover:translate-x-2"
                              style={{
                                animation: `fadeInUp 0.4s ease-out ${index * 0.1}s both`,
                              }}
                            >
                              {action}
                            </div>
                          ))}
                        </div>

                        <button
                          onClick={resetQuiz}
                          className="w-full px-8 py-5 bg-[#FFED00] border-4 border-black brutalist-shadow text-xl font-black uppercase transition-all duration-300 hover:translate-y-2 hover:shadow-none active:scale-95"
                        >
                          GET STARTED NOW
                        </button>
                      </>
                    )
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
