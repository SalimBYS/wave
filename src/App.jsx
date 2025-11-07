import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Actions from "./components/Actions"
import Commitment from "./components/Commitment"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="bg-white">
      <Navbar />
      <Hero />
      <About />
      <Actions />
      <Commitment />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
