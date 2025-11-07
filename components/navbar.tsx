"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#actions", label: "Our Actions" },
    { href: "#commitment", label: "Commitment" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <nav className="fixed w-full bg-[#007C91] bg-opacity-95 backdrop-blur-sm z-50 border-b border-[#005F70]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_r4olw2r4olw2r4ol-Photoroom-7Yijc6LTz3Wc1eRAqPpQ3Yq9A5PVvN.png"
            alt="One Wave Logo"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
          <span className="font-bold text-lg text-white hidden sm:inline">One Wave</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white hover:text-[#22B6D1] transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#006B80] border-t border-[#005F70]">
          <div className="flex flex-col gap-4 p-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white hover:text-[#22B6D1] transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
