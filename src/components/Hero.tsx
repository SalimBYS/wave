"use client"

import { useState } from "react"
import ImageModal from "./ImageModal"

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="bg-white py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-teal-dark mb-6 leading-tight">Beach Clean Up</h1>
              <p className="text-lg text-gray-600 mb-8">
                Join the movement to save our beaches and care for the future. Together, we create waves of positive
                change.
              </p>
              <button className="bg-ocean-blue text-white px-8 py-3 rounded-lg hover:bg-teal-dark transition-colors font-semibold">
                Get Involved
              </button>
            </div>

            {/* Right - Billboard Image */}
            <div onClick={() => setIsModalOpen(true)} className="cursor-pointer group">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blllboard.png-d3B2munyHsAiNvKO2w66wAwa2Xrizz.jpeg"
                alt="Beach Cleanup Billboard"
                className="w-full h-auto rounded-lg shadow-lg group-hover:shadow-2xl group-hover:scale-105 transition-all duration-300"
              />
              <p className="text-center text-sm text-gray-500 mt-2 group-hover:text-ocean-blue transition-colors">
                Click to enlarge
              </p>
            </div>
          </div>
        </div>
      </section>

      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blllboard.png-d3B2munyHsAiNvKO2w66wAwa2Xrizz.jpeg"
        imageAlt="Beach Cleanup Billboard"
      />
    </>
  )
}
