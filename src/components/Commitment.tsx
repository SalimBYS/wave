export default function Commitment() {
  return (
    <section id="commitment" className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-dark mb-4 text-center">Our Commitment</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We are committed to creating lasting positive impact through consistent action and community engagement.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-teal-dark/10 to-ocean-blue/10 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-teal-dark mb-4">Environmental Goals</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-green-fresh font-bold">✓</span>
                <span>Remove 1,000+ tons of waste from beaches</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-fresh font-bold">✓</span>
                <span>Engage 10,000+ youth activists</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-fresh font-bold">✓</span>
                <span>Establish marine protected zones</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-fresh/10 to-ocean-blue/10 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-teal-dark mb-4">Community Values</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-green-fresh font-bold">✓</span>
                <span>Inclusivity and equal participation</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-fresh font-bold">✓</span>
                <span>Transparency in our initiatives</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-fresh font-bold">✓</span>
                <span>Long-term sustainability focus</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
