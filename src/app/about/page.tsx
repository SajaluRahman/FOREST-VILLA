'use client'
import Navbar from '../components/Navbar'
import AboutHero from '../components/AboutHero'
import AboutSections from '../components/AboutSections'
import { useStore } from '../store/index.ts'

export default function AboutPage() {
  const { page } = useStore()
  return (
    <>
      <Navbar />
      <div className={page === 'about' ? 'block' : 'hidden'}>
        <AboutHero />
        <AboutSections />
      </div>
    </>
  )
}