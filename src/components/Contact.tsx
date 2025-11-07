"use client"

import type React from "react"

import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for reaching out! We will get back to you soon.")
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="py-16 md:py-24 px-4 gradient-teal-blue">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-dark mb-4 text-center">Get In Touch</h2>
        <p className="text-center text-gray-600 mb-12">
          Have questions or want to join our movement? Contact us today.
        </p>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-ocean-blue transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-ocean-blue transition-colors"
              placeholder="Your email"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-ocean-blue transition-colors resize-none"
              placeholder="Your message"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-ocean-blue text-white font-semibold py-3 rounded-lg hover:bg-teal-dark transition-colors"
          >
            Send Message
          </button>
        </form>

        <div className="mt-12 grid md:grid-cols-2 gap-6 text-center">
          <div>
            <h3 className="text-lg font-semibold text-teal-dark mb-2">Phone</h3>
            <p className="text-gray-600">+216 93 166 166</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-teal-dark mb-2">Location</h3>
            <p className="text-gray-600">Rades Beach, Tunisia</p>
          </div>
        </div>
      </div>
    </section>
  )
}
