import React from 'react'
import heroImage from '../assets/modern-luxury-home-large-glass-windows-lush-green-lawn-sleek-contemporary-house-multiple-stories-well-manicured-432307896.webp'

function Hero() {
  return (
    <section
      className="relative h-[520px] overflow-hidden bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.25),_transparent_40%)]" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-5 px-4 text-center">
        <div className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] backdrop-blur-sm">
          Luxury living, made simple
        </div>
        <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">Find the property that feels like home</h1>
        <p className="max-w-2xl text-lg text-white/90 md:text-xl">Explore exceptional homes, smart investments, and expert guidance tailored to your next move.</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <a href="/properties" className="rounded-full bg-blue-800 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-900">
            Browse Listings
          </a>
          <a href="/contact" className="rounded-full border border-white/60 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero