export default function Hero() {
  return (
    <section
      className="hero h-screen flex items-center justify-center text-center relative bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.6)),url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
      }}
    >
      <div className="hero-content animate-fadeInUp">
        <h1 className="font-playfair text-white font-bold text-[clamp(3rem,8vw,6rem)] mb-5 drop-shadow-lg">Luxury Living in Nature</h1>
        <p className="text-[#d4af37] font-light tracking-[2px] text-[clamp(1.2rem,3vw,1.8rem)] animate-fadeInUp2">Where Architecture Meets Forest</p>
      </div>
    </section>
  )
}