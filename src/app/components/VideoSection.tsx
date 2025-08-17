'use client'
import { useState } from 'react'

export default function VideoSection() {
  const [playing, setPlaying] = useState(false)
  return (
    <section
      className="video-section h-[80vh] flex items-center justify-center relative bg-cover bg-center mt-[-10vh] z-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
      }}
    >
      <div className="video-content text-center">
        <h2 className="font-playfair text-white text-[3rem] mb-8">Experience the Journey</h2>
        <div
          className={`play-btn w-20 h-20 bg-[#d4af37]/90 rounded-full flex items-center justify-center mx-auto cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[#d4af37]`}
          onClick={() => {
            setPlaying(true)
            setTimeout(() => setPlaying(false), 2000)
          }}
        >
          <span className="text-black text-2xl">
            {playing ? <span className="text-lg">Playing...</span> : '▶'}
          </span>
        </div>
      </div>
    </section>
  )
}