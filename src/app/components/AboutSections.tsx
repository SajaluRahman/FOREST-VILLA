const aboutSections = [
  {
    title: "Vision & Philosophy",
    desc: [
      "For over two decades, Forest Villa has pioneered sustainable luxury architecture that honors the natural world. We believe that true luxury lies not in excess, but in the perfect harmony between human comfort and environmental stewardship.",
      "Each project begins with deep listening—to the land, the trees, the natural rhythms that have existed for centuries. Our architects and designers work as collaborators with nature, not conquerors of it."
    ],
    img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    title: "Sustainable Craftsmanship",
    desc: [
      "Every villa is constructed using responsibly sourced materials and cutting-edge sustainable technologies. Solar integration, geothermal systems, and rainwater harvesting are seamlessly woven into designs that never compromise on luxury or comfort.",
      "Our master craftspeople bring generations of expertise to every project, ensuring that each home will stand as a testament to quality and environmental responsibility for decades to come."
    ],
    img: "https://images.unsplash.com/photo-1600566752734-82764e64beb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80"
  },
  {
    title: "Living Legacy",
    desc: [
      "When you choose Forest Villa, you're not just purchasing a home—you're joining a community of environmental stewards committed to preserving these magnificent landscapes for future generations.",
      "Our ongoing forest conservation initiatives ensure that the natural beauty surrounding each villa continues to thrive, creating a living legacy that grows more valuable with each passing year."
    ],
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  }
]

export default function AboutSections() {
  return (
    <div className="about-content py-24 px-[5%] bg-gradient-to-br from-black to-[#1a2e1a]">
      {aboutSections.map((s, idx) => (
        <div
          key={s.title}
          className={`about-section max-w-[1200px] mx-auto mb-20 grid md:grid-cols-2 gap-16 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
        >
          <div className="about-text">
            <h2 className="font-playfair text-3xl text-[#d4af37] mb-8">{s.title}</h2>
            {s.desc.map((d, i) => (
              <p className="text-[#ccc] text-[1.2rem] mb-5 leading-8" key={i}>{d}</p>
            ))}
          </div>
          <div
            className="about-image h-[400px] bg-cover bg-center rounded-xl"
            style={{ backgroundImage: `url('${s.img}')` }}
          ></div>
        </div>
      ))}
    </div>
  )
}