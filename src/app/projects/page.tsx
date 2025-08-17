'use client'
import Navbar from '../components/Navbar'
import ProjectsGallery from '../components/ProjectsGallery'
import { useStore } from '../store/index.ts'

export default function ProjectsPage() {
  const { page } = useStore()
  return (
    <>
      <Navbar />
      <div className={page === 'projects' ? 'block' : 'hidden'}>
        <ProjectsGallery />
      </div>
    </>
  )
}