export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-teal-dark text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_r4olw2r4olw2r4ol-Photoroom-7Yijc6LTz3Wc1eRAqPpQ3Yq9A5PVvN.png"
                alt="One Wave Logo"
                className="h-8 w-8"
              />
              <span className="font-bold text-lg">ONE WAVE</span>
            </div>
            <p className="text-sm text-blue-100">
              Creating waves of positive change for a cleaner, more sustainable tomorrow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-green-fresh transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#actions" className="hover:text-green-fresh transition-colors">
                  Actions
                </a>
              </li>
              <li>
                <a href="#commitment" className="hover:text-green-fresh transition-colors">
                  Commitment
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-fresh transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <p className="text-sm mb-2">+216 93 166 166</p>
            <p className="text-sm mb-4">Rades Beach, Tunisia</p>
            <p className="text-sm">www.changers.com</p>
          </div>
        </div>

        <div className="border-t border-blue-400 pt-8 text-center text-sm text-blue-100">
          <p>&copy; {currentYear} Changer's – One Wave. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
