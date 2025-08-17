'use client'
import { useStore } from '../store/index.ts'
import { useRouter } from 'next/navigation'

const projects = [
  {
    id: "canopy",
    title: "Canopy House",
    desc: "A treehouse for adults, suspended among ancient redwoods",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: "stone",
    title: "Stone & Glass",
    desc: "Modern minimalism meets natural stone formations",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80"
  },
  {
    id: "riverside",
    title: "Riverside Retreat",
    desc: "Luxury by the water's edge, where forest meets stream",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  }
]

export default function ProjectsPreview() {
  const { setPage, setSelectedProject } = useStore()
  const router = useRouter()
  return (
    <section className="projects-preview py-32 px-[5%] bg-gradient-to-br from-black to-[#1a2e1a] relative z-10">
      <div className="section-title text-center mb-20">
        <h2 className="font-playfair text-[#d4af37] text-[3.5rem] mb-5">Featured Projects</h2>
        <p className="text-[#ccc] text-[1.3rem] max-w-xl mx-auto">
          Discover our signature collection of forest villas, each one a unique interpretation of luxury living in harmony with nature.
        </p>
      </div>
      <div className="projects-grid grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
        {projects.map((p) => (
          <div
            key={p.id}
            className="project-card relative h-[300px] bg-cover bg-center rounded-lg overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.3)] animate-fadeInUp"
            style={{ backgroundImage: `url('${p.img}')` }}
            onClick={() => setSelectedProject(p.id)}
          >
            <div className="project-overlay absolute left-0 right-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent py-10 px-8 translate-y-5 transition-all duration-300 hover:translate-y-0">
              <h3 className="font-playfair text-[#d4af37] text-[1.8rem] mb-2">{p.title}</h3>
              <p className="text-[#ccc]">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="view-more-btn text-center">
        <button
          className="btn inline-block py-4 px-10 border-2 border-[#d4af37] text-[#d4af37] bg-transparent font-medium tracking-wider transition-all duration-300 hover:bg-[#d4af37] hover:text-black"
          onClick={() => {
            setPage('projects')
            router.push('/projects')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          View More Projects
        </button>
      </div>
    </section>
  )
}