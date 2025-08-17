export default function AboutHero() {
  return (
    <div
      className="about-hero h-[60vh] bg-cover bg-center flex items-center justify-center text-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.7)),url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80')"
      }}
    >
      <div>
        <h1 className="font-playfair text-5xl text-[#d4af37] mb-5">Our Story</h1>
        <p className="text-[#ccc] text-[1.5rem]">Crafting luxury experiences in harmony with nature</p>
      </div>
    </div>
  )
}