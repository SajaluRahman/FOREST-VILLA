'use client'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VillaShowcase from './components/VillaShowcase'
import ProjectsPreview from './components/ProjectsPreview'
import VideoSection from './components/VideoSection'
import Reviews from './components/Reviews'
import { useStore } from './store/index.ts'

export default function HomePage() {
  const { page } = useStore()

  return (
    <>
      <Navbar />
      {/* SPA-like page switch */}
      <div className={page === 'home' ? 'block' : 'hidden'}>
        <Hero />
        <VillaShowcase />
        <ProjectsPreview />
        <VideoSection />
        <Reviews />
      </div>
    </>
  )
}