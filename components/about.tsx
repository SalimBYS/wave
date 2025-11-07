"use client"

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-r from-white via-[#f0f8fa] to-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#007C91] mb-12 text-center">About Changer's – One Wave</h2>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <p className="text-lg text-foreground leading-relaxed mb-6">
              Changer's is a Tunisian youth environmental initiative that works to restore the beauty and safety of
              Radès Beach through awareness campaigns, volunteer clean-ups, and partnerships with municipalities and
              NGOs.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              Our mission is to raise awareness, protect beaches, and promote sustainability through education and
              action. We believe that when youth come together, we can create real, lasting change.
            </p>
          </div>

          {/* Placeholder images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#e8f4f8] rounded-lg h-48 flex items-center justify-center text-4xl hover:shadow-lg transition-shadow">
              👥
            </div>
            <div className="bg-[#e8f4f8] rounded-lg h-48 flex items-center justify-center text-4xl hover:shadow-lg transition-shadow">
              🏖️
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
