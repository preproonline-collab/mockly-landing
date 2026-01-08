import Header from './components/Header'
import Hero from './components/Hero'
import WaitlistBenefits from './components/WaitlistBenefits'
import Stats from './components/Stats'
import Features from './components/Features'
import TrendingRoles from './components/TrendingRoles'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import HowItWorks from './components/HowItWorks'
import SecurityInfo from './components/SecurityInfo'
import Urgency from './components/Urgency'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative flex min-h-screen w-full bg-background-main">
      <div className="flex-1 w-full px-4 lg:px-8 py-4 max-w-[1600px] mx-auto">
        <Header />
        <main>
          <Hero />
          <WaitlistBenefits />
          <Stats />
          <Features />
          <TrendingRoles />
          <Pricing />
          <FAQ />
          <HowItWorks />
          <SecurityInfo />
          <Urgency />
          <Footer />
        </main>
      </div>
    </div>
  )
}

export default App
