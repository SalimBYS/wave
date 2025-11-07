"use client"

import type React from "react"
import { useState } from "react"
import { Mail, MapPin, Instagram } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-r from-[#e8f4f8] via-[#f0f8fa] to-[#e8f4f8]">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#007C91] mb-4 text-center">Join the Movement!</h2>
        <p className="text-center text-foreground mb-12 text-lg">
          Be part of the Wave of Change — volunteer, share, and act with us.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg p-8 shadow-md border border-[#d4e9f0]">
            <h3 className="text-2xl font-bold text-[#007C91] mb-6">Get In Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-[#d4e9f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22B6D1]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-[#d4e9f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22B6D1]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 border border-[#d4e9f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22B6D1] resize-none h-24"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#22B6D1] hover:bg-[#1a96ac] text-white py-3 rounded-lg font-semibold transition-all"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg p-6 shadow-md border border-[#d4e9f0]">
              <div className="flex items-start gap-4">
                <Mail className="text-[#22B6D1] mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-semibold text-[#007C91] mb-1">Email</h4>
                  <a
                    href="mailto:changers.tn@gmail.com"
                    className="text-foreground hover:text-[#22B6D1] transition-colors"
                  >
                    changers.tn@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md border border-[#d4e9f0]">
              <div className="flex items-start gap-4">
                <Instagram className="text-[#22B6D1] mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-semibold text-[#007C91] mb-1">Follow Us</h4>
                  <a
                    href="https://www.instagram.com/waveofchange7"
                    className="text-foreground hover:text-[#22B6D1] transition-colors"
                  >
                    @ChangersTN
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md border border-[#d4e9f0]">
              <div className="flex items-start gap-4">
                <MapPin className="text-[#22B6D1] mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-semibold text-[#007C91] mb-1">Location</h4>
                  <a 
                  href="https://maps.app.goo.gl/AU8VHN9LJsjGxZpz9"
                  className="text-foreground hover:text-[#22B6D1] transition-colors">Radès, Tunisia
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
