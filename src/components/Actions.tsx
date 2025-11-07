export default function Actions() {
  const phases = [
    { num: 1, title: "Phase 1: Awareness", desc: "Education and community engagement programs" },
    { num: 2, title: "Phase 2: Action", desc: "Organize and execute beach cleanup events" },
    { num: 3, title: "Phase 3: Impact", desc: "Measure results and celebrate achievements" },
    { num: 4, title: "Phase 4: Scale", desc: "Expand initiatives across more beaches" },
  ]

  return (
    <section id="actions" className="py-16 md:py-24 px-4 gradient-green-teal">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-dark mb-4 text-center">Our Actions</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We operate through structured phases to maximize impact and ensure sustainable change.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase) => (
            <div
              key={phase.num}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:border-ocean-blue border-2 border-transparent transition-all"
            >
              <div className="w-12 h-12 bg-ocean-blue text-white rounded-full flex items-center justify-center font-bold mb-4">
                {phase.num}
              </div>
              <h3 className="text-lg font-semibold text-teal-dark mb-2">{phase.title}</h3>
              <p className="text-gray-600 text-sm">{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
