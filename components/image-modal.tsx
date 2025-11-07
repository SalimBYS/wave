"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import Image from "next/image"

interface ImageModalProps {
  src: string
  alt: string
  trigger: React.ReactNode
}

export default function ImageModal({ src, alt, trigger }: ImageModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="cursor-pointer hover:opacity-90 transition-opacity">
        {trigger}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-[#22B6D1] transition-colors"
            >
              <X size={32} />
            </button>
            <Image
              src={src || "/placeholder.svg"}
              alt={alt}
              width={1200}
              height={800}
              className="w-full h-auto rounded-lg"
              priority
            />
          </div>
        </div>
      )}
    </>
  )
}
