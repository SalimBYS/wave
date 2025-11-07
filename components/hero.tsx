"use client"

import { ArrowDown } from "lucide-react"
import Image from "next/image"
import ImageModal from "./image-modal"

export default function Hero() {
  return (
    <section id="home" className="pt-20 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f0f8fa] to-[#e8f4f8]">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <defs>
              <pattern id="waves" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M-40,60 Q30,20 100,60 T260,60" stroke="#22B6D1" strokeWidth="2" fill="none" opacity="0.1" />
              </pattern>
            </defs>
            <rect width="1200" height="600" fill="url(#waves)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left">
            <div className="mb-6 inline-block">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_r4olw2r4olw2r4ol-Photoroom-7Yijc6LTz3Wc1eRAqPpQ3Yq9A5PVvN.png"
                alt="One Wave Logo"
                width={60}
                height={60}
                className="h-16 w-auto"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#007C91] mb-4 leading-tight">Join the Wave</h1>
            <p className="text-lg md:text-xl text-foreground mb-8 leading-relaxed">
              Together, we can protect our coasts and build a cleaner tomorrow for generations to come.
            </p>
            <a
              href="#contact"
              className="inline-block bg-[#22B6D1] hover:bg-[#1a96ac] text-white px-8 py-4 rounded-lg font-semibold transition-all hover:shadow-lg transform hover:scale-105"
            >
              Join Us
            </a>
          </div>

          <div className="flex justify-center">
            <ImageModal
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blllboard.png-d3B2munyHsAiNvKO2w66wAwa2Xrizz.jpeg"
              alt="Beach cleanup event"
              trigger={
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blllboard.png-d3B2munyHsAiNvKO2w66wAwa2Xrizz.jpeg"
                  alt="Beach cleanup event"
                  width={400}
                  height={500}
                  className="rounded-lg shadow-xl hover:shadow-2xl transition-shadow w-full max-w-sm h-auto"
                />
              }
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-[#22B6D1]" size={32} />
      </div>
    </section>
  )
}
