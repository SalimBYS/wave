"use client"

import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-[#007C91] text-white py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_r4olw2r4olw2r4ol-Photoroom-7Yijc6LTz3Wc1eRAqPpQ3Yq9A5PVvN.png"
                alt="One Wave Logo"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
              <span className="font-bold text-lg">One Wave</span>
            </div>
            <p className="text-sm opacity-90">A Tunisian youth environmental initiative.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="#about" className="hover:opacity-100 transition-opacity">
                  About
                </a>
              </li>
              <li>
                <a href="#actions" className="hover:opacity-100 transition-opacity">
                  Our Actions
                </a>
              </li>
              <li>
                <a href="#commitment" className="hover:opacity-100 transition-opacity">
                  Commitment
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:opacity-100 transition-opacity">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="https://instagram.com/ChangersTN" className="hover:opacity-100 transition-opacity">
                  Instagram
                </a>
              </li>
              <li>
                <a href="mailto:changers.tn@gmail.com" className="hover:opacity-100 transition-opacity">
                  Email
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-lg font-semibold mb-4">A Cleaner Tomorrow</p>
          <p className="text-sm opacity-75">© {new Date().getFullYear()} Changer's – One Wave. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
