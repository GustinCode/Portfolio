import HeroSection from './components/HeroSection'
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/react"
import Navbar from './components/Navbar'
import AboutSection from './components/AboutSection.jsx'
import ProjectSection from './components/ProjectSection'
import AISection from './components/AISection'
import EmailSection from './components/EmailSection'
import Footer from './components/Footer'
import AchievementSection from './components/AchievementSection'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#08080a] text-zinc-100">
      <SpeedInsights />
      <Analytics />
      <Navbar />
      <div className="container max-w-6xl mx-auto px-6 sm:px-8 pt-28 pb-16 space-y-24">
        <HeroSection />
        <AchievementSection />
        <AboutSection />
        <ProjectSection />
        <AISection />
        <EmailSection />
      </div>
      <Footer />
    </main>
  )
}
