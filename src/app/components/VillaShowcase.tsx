const showcase = [
  {
    title: "Forest Sanctuary",
    img: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80",
    desc: [
      "Nestled within ancient oak groves, each villa is a masterpiece of sustainable luxury. Floor-to-ceiling windows dissolve the boundaries between interior comfort and natural splendor.",
      "Every detail crafted to enhance your connection with the forest, from the whisper of leaves to the filtered sunlight that dances across handcrafted interiors."
    ]
  },
  {
    title: "Architectural Poetry",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80",
    desc: [
      "Our villas blend contemporary sophistication with organic forms inspired by the forest itself. Clean lines complement natural textures, creating spaces that breathe with the rhythm of nature.",
      "Each residence is uniquely positioned to capture the forest's changing moods throughout the seasons, offering an ever-evolving backdrop to your daily life."
    ]
  }
]

export default function VillaShowcase() {
  return (
    <section className="villa-showcase relative min-h-[120vh] bg-black">
      {showcase.map((item, idx) => (
        <div
          key={item.title}
          className={`showcase-item relative h-screen flex items-center ${idx % 2 === 1 ? 'flex-row-reverse' : ''} mb-[-20vh]`}
        >
          <div
            className="showcase-image flex-1 h-[80vh] bg-cover bg-center relative z-10"
            style={{ backgroundImage: `url('${item.img}')` }}
          />
          <div className="showcase-content flex-1 py-20 px-10 md:px-20 bg-gradient-to-br from-[#14201ecf] to-black/90 flex flex-col justify-center z-20 relative">
            <h2 className="font-playfair text-[#d4af37] text-5xl mb-7">{item.title}</h2>
            {item.desc.map((d, i) => (
              <p className="text-[#ccc] text-[1.2rem] mb-5 leading-8" key={i}>{d}</p>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}