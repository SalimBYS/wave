"use client"

export default function Actions() {
  const phases = [
    {
      number: "1",
      title: "Awareness",
      description: "Posters, school workshops, and social media campaigns.",
      icon: "📢",
    },
    {
      number: "2",
      title: "Clean-Ups",
      description: "Monthly beach clean-ups with volunteers.",
      icon: "🧹",
    },
    {
      number: "3",
      title: "Partnerships",
      description: "Working with NGOs and Plages Propres.",
      icon: "🤝",
    },
  ]

  return (
    <section id="actions" className="py-20 bg-gradient-to-r from-[#e8f4f8] via-[#f0f8fa] to-[#e8f4f8]">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#007C91] mb-4 text-center">What We Do</h2>
        <p className="text-center text-foreground mb-12 text-lg">Our three-phase approach to beach conservation</p>

        <div className="grid md:grid-cols-3 gap-8">
          {phases.map((phase) => (
            <div
              key={phase.number}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow text-center border border-[#d4e9f0]"
            >
              <div className="text-5xl mb-4">{phase.icon}</div>
              <h3 className="text-2xl font-bold text-[#007C91] mb-3">
                Phase {phase.number}: {phase.title}
              </h3>
              <p className="text-foreground leading-relaxed">{phase.description}</p>
            </div>
          ))}
        </div>

        {/* Wave divider */}
        <div className="mt-16 text-center">
          <svg className="w-full h-12" viewBox="0 0 1200 50" preserveAspectRatio="none">
            <path
              d="M0,25 Q150,5 300,25 T600,25 T900,25 T1200,25"
              stroke="#22B6D1"
              strokeWidth="2"
              fill="none"
              opacity="0.3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
