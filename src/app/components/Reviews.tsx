const reviews = [
  {
    stars: 5,
    text: `"Living here feels like a constant retreat. The way morning light filters through our floor-to-ceiling windows is pure magic. It's luxury redefined."`,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80",
    name: "Sarah Chen",
    role: "Canopy House Owner"
  },
  {
    stars: 5,
    text: `"The attention to sustainable luxury is extraordinary. Every detail honors the forest while providing unprecedented comfort and sophistication."`,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80",
    name: "Michael Torres",
    role: "Stone & Glass Resident"
  },
  {
    stars: 5,
    text: `"Waking up to the sound of the stream and forest birds, yet having every modern amenity at our fingertips. It's the perfect balance of nature and luxury."`,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80",
    name: "Emma Rodriguez",
    role: "Riverside Retreat Owner"
  }
]

export default function Reviews() {
  return (
    <section className="reviews py-32 px-[5%] bg-black relative z-30">
      <div className="section-title text-center mb-20">
        <h2 className="font-playfair text-[#d4af37] text-[3.5rem] mb-5">Client Stories</h2>
        <p className="text-[#ccc] text-[1.3rem] max-w-xl mx-auto">
          Hear from those who&apos;ve discovered their perfect forest sanctuary
        </p>
      </div>
      <div className="reviews-grid grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[1200px] mx-auto">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="review-card bg-gradient-to-br from-[#1e281ecc] to-[#141414e6] p-10 rounded-xl border border-[#d4af37]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/50 animate-fadeInUp"
          >
            <div className="stars text-[#d4af37] text-lg mb-5">
              {'★★★★★'.slice(0, r.stars)}
            </div>
            <p className="review-text text-[#ccc] mb-6 leading-8 italic">{r.text}</p>
            <div className="reviewer flex items-center gap-4">
              <div
                className="reviewer-avatar w-[50px] h-[50px] rounded-full bg-[#d4af37] bg-cover"
                style={{ backgroundImage: `url('${r.avatar}')` }}
              ></div>
              <div className="reviewer-info">
                <h4 className="text-[#d4af37] text-lg">{r.name}</h4>
                <p className="text-[#888] text-[0.9rem]">{r.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}