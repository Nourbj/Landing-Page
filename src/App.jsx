import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WeUnderstandSection from './components/WeUnderstandSection'
import ClearProcessSection from './components/ClearProcessSection'
import CTASection from './components/CTASection'

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <WeUnderstandSection />
      <ClearProcessSection />
      <CTASection />
    </div>
  )
}

export default App
