"use client"

import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-teal-dark text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_r4olw2r4olw2r4ol-Photoroom-7Yijc6LTz3Wc1eRAqPpQ3Yq9A5PVvN.png"
              alt="One Wave Logo"
              className="h-10 w-10"
            />
            <span className="font-bold text-xl hidden sm:inline">ONE WAVE</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <a href="#about" className="hover:text-green-fresh transition-colors">
              About
            </a>
            <a href="#actions" className="hover:text-green-fresh transition-colors">
              Actions
            </a>
            <a href="#commitment" className="hover:text-green-fresh transition-colors">
              Commitment
            </a>
            <a href="#contact" className="hover:text-green-fresh transition-colors">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex flex-col gap-1">
            <span className="w-6 h-0.5 bg-white block"></span>
            <span className="w-6 h-0.5 bg-white block"></span>
            <span className="w-6 h-0.5 bg-white block"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col gap-4 mt-4">
            <a href="#about" className="hover:text-green-fresh transition-colors">
              About
            </a>
            <a href="#actions" className="hover:text-green-fresh transition-colors">
              Actions
            </a>
            <a href="#commitment" className="hover:text-green-fresh transition-colors">
              Commitment
            </a>
            <a href="#contact" className="hover:text-green-fresh transition-colors">
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
