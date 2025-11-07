export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 px-4 gradient-teal-blue">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-dark mb-4 text-center">About Us</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Changer's – One Wave is a youth-led environmental initiative from Tunisia dedicated to preserving our beaches
          and promoting sustainable practices for a cleaner tomorrow.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: "🌊",
              title: "Ocean Conservation",
              desc: "Protecting marine ecosystems through beach cleanups and awareness",
            },
            {
              icon: "♻️",
              title: "Sustainability",
              desc: "Promoting eco-friendly practices and circular economy principles",
            },
            { icon: "👥", title: "Community", desc: "Building a movement of youth activists making real change" },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-teal-dark mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
