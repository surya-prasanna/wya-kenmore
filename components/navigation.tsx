"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#mission", label: "Mission" },
    { href: "#calculator", label: "Calculator" },
    { href: "#levies", label: "Levies" },
    { href: "#action", label: "Take Action" },
    { href: "#team", label: "Team" },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-[#F5F5DC] border-b-4 border-black transition-all duration-300 ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a
              href="#"
              className="text-2xl font-bold tracking-tight hover:rotate-1 transition-all hover:scale-110 active:scale-95"
            >
              WYA KENMORE
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-bold uppercase tracking-tight hover:text-[#FF006E] transition-all relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-1 bg-[#FF006E] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 border-4 border-black bg-[#FFED00] brutalist-shadow-sm hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden" style={{ animation: "fadeIn 0.3s ease-out" }}>
          <div className="absolute inset-0 bg-[#FFED00] pt-24 px-6">
            <div className="flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-bold uppercase tracking-tight border-4 border-black p-4 bg-white brutalist-shadow hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
                  style={{
                    animation: `fadeInUp 0.3s ease-out ${index * 0.1}s both`,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
