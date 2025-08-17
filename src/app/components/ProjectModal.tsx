'use client'
import { useStore } from '../store/index.ts'
import { useEffect } from 'react'
import { Dialog } from '@headlessui/react'
import Image from 'next/image.js'

// Define the type for project keys
type ProjectKey = 'canopy' | 'stone' | 'riverside' | 'pavilion' | 'woodland' | 'mountain'

// Define the type for project data
interface ProjectData {
  headline: string
  images: string[]
  desc: string
}

// Define the type for projectsData
interface ProjectsData {
  [key: string]: ProjectData
}

// Define the projectsData with explicit type
const projectsData: ProjectsData = {
  canopy: {
    headline: "Canopy House",
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    desc: "A treehouse for adults, suspended among ancient redwoods. Elevated living among ancient redwoods with panoramic views."
  },
  stone: {
    headline: "Stone & Glass",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    desc: "Modern minimalism meets natural stone formations. Minimalist luxury in natural stone, blending sophistication and nature."
  },
  riverside: {
    headline: "Riverside Retreat",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    desc: "Luxury by the water's edge, where forest meets stream. Wake up to the sound of the stream and forest birds."
  },
  pavilion: {
    headline: "Forest Pavilion",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    desc: "Contemporary design in woodland setting. Artistic spaces surrounded by trees."
  },
  woodland: {
    headline: "Woodland Sanctuary",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    desc: "Seamless indoor-outdoor living experience. The ultimate forest sanctuary."
  },
  mountain: {
    headline: "Mountain Edge",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    desc: "Perched on the forest's edge with panoramic views."
  }
}

export default function ProjectModal() {
  // Update the store's type to use ProjectKey
  const { projectModalOpen, setProjectModalOpen, selectedProject } = useStore() as {
    projectModalOpen: boolean
    setProjectModalOpen: (open: boolean) => void
    selectedProject: ProjectKey | null
  }

  const project = selectedProject ? projectsData[selectedProject] : null

  useEffect(() => {
    if (projectModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [projectModalOpen])

  if (!projectModalOpen || !project) return null

  return (
    <Dialog open={projectModalOpen} onClose={() => setProjectModalOpen(false)} className="fixed z-[9999] inset-0 flex items-center justify-center">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur" aria-hidden="true" />
      {/* Modal Panel */}
      <Dialog.Panel className="relative bg-black rounded-2xl max-w-2xl w-full mx-4 p-8 shadow-2xl border border-[#d4af37]/20 animate-fadeInUp">
        <button
          className="absolute top-4 right-4 text-[#d4af37] text-2xl hover:text-white transition"
          onClick={() => setProjectModalOpen(false)}
        >
          ×
        </button>
        <h2 className="font-playfair text-[#d4af37] text-3xl mb-4">{project.headline}</h2>
        <p className="mb-6 text-[#ccc]">{project.desc}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
          {project.images.map((img, i) => (
            <div
              key={i}
              className="rounded-lg overflow-hidden border border-[#d4af37]/10 animate-fadeInUp"
            >
              <Image 
                height={192}
                width={900}
                src={img}
                alt={project.headline}
                className="w-full h-48 object-cover"
                style={{ objectPosition: 'center' }}
              />
            </div>
          ))}
        </div>
      </Dialog.Panel>
    </Dialog>
  )
}