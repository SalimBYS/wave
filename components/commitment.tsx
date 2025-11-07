"use client"

export default function Commitment() {
  const commitments = [
    { icon: "🌍", label: "Barcelona Convention" },
    { icon: "⚖️", label: "Legal Standards" },
    { icon: "♻️", label: "Waste Management" },
    { icon: "🌊", label: "Ocean Protection" },
  ]

  return (
    <section id="commitment" className="py-20 bg-gradient-to-r from-white via-[#f0f8fa] to-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#007C91] mb-12 text-center">
          Our Environmental Commitment
        </h2>

        <div className="bg-gradient-to-r from-[#22B6D1]/10 to-[#6CC16F]/10 rounded-lg p-8 md:p-12 mb-12 border border-[#d4e9f0]">
          <p className="text-lg text-foreground leading-relaxed mb-8">
            We act under both national and international standards: the Barcelona and MARPOL Conventions, and Tunisian
            laws on environment, water, and waste management.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {commitments.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-2">{item.icon}</div>
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#007C91] text-white rounded-lg p-8 text-center">
          <p className="text-xl md:text-2xl font-semibold italic">
            "Small actions, when multiplied by many, can change the world."
          </p>
        </div>
      </div>
    </section>
  )
}
