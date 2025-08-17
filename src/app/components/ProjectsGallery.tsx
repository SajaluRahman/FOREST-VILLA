import { useStore } from '../store/index.ts'

const gallery = [
  {
    id: "canopy",
    title: "Canopy House",
    desc: "Elevated living among ancient redwoods",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: "stone",
    title: "Stone & Glass",
    desc: "Minimalist luxury in natural stone",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80"
  },
  {
    id: "riverside",
    title: "Riverside Retreat",
    desc: "Luxury by the forest stream",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: "pavilion",
    title: "Forest Pavilion",
    desc: "Contemporary design in woodland setting",
    img: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80"
  },
  {
    id: "woodland",
    title: "Woodland Sanctuary",
    desc: "Seamless indoor-outdoor living experience",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80"
  },
  {
    id: "mountain",
    title: "Mountain Edge",
    desc: "Perched on the forest's edge with panoramic views",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  }
]

export default function ProjectsGallery() {
  const { setSelectedProject } = useStore()
  return (
    <section className="projects-page py-32 px-[5%] min-h-screen">
      <div className="section-title text-center mb-20">
        <h2 className="font-playfair text-[#d4af37] text-[3.5rem] mb-5">Our Complete Collection</h2>
        <p className="text-[#ccc] text-[1.3rem] max-w-xl mx-auto">
          Explore our full portfolio of luxury forest villas, each designed to create a unique connection with nature
        </p>
      </div>
      <div className="projects-gallery grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1400px] mx-auto">
        {gallery.map((g) => (
          <div
            key={g.id}
            className="gallery-item relative h-[350px] bg-cover bg-center rounded-xl overflow-hidden cursor-pointer transition-all duration-400 hover:scale-105 animate-fadeInUp"
            style={{ backgroundImage: `url('${g.img}')` }}
            onClick={() => setSelectedProject(g.id)}
          >
            <div className="gallery-overlay absolute inset-0 bg-gradient-to-br from-black/40 to-[#d4af37]/10 flex items-end p-10 opacity-0 hover:opacity-100 transition-all duration-400">
              <div className="gallery-info">
                <h3 className="font-playfair text-2xl text-white mb-2">{g.title}</h3>
                <p className="text-[#ccc] text-base">{g.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
