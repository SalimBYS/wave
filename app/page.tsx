import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Actions from "@/components/actions"
import Commitment from "@/components/commitment"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Actions />
      <Commitment />
      <Contact />
      <Footer />
    </>
  )
}
