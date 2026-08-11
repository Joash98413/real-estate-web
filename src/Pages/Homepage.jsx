import React, { useContext } from 'react'
import Hero from '../Components/Hero'
import Search from '../Components/Search'
import EstateList from '../Components/EstateList';
import { HomeContext } from '../Context/HomeContext.jsx'
import PropertyCard from '../Components/PropertyCard.jsx'

function Homepage() {
  const { allHomes } = useContext(HomeContext)
  const featuredHomes = allHomes.filter((home) => home.featured).slice(0, 3)

  return (
    <div>
      <Hero />
      <Search />
      <section className="mx-auto mb-12 max-w-6xl px-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Featured Homes</p>
            <h2 className="text-3xl font-bold text-gray-800">Handpicked luxury and comfort</h2>
          </div>
          <a href="/properties" className="text-sm font-semibold text-blue-700 hover:underline">View all properties</a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredHomes.map((home) => (
            <PropertyCard key={home.id} home={home} />
          ))}
        </div>
      </section>

      <section className="mx-auto mb-12 max-w-6xl px-4">
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-8 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Why buyers choose us</p>
              <h3 className="mt-2 text-3xl font-bold text-gray-800">Trusted guidance from first viewing to final signature</h3>
              <p className="mt-4 text-lg text-gray-600">
                We combine market insight, tailored recommendations, and a simple buying journey so you can move with confidence.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-2xl font-bold text-blue-700">24/7</p>
                <p className="mt-1 text-sm text-gray-600">Support for inquiries and viewings</p>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-2xl font-bold text-blue-700">100%</p>
                <p className="mt-1 text-sm text-gray-600">Transparent pricing guidance</p>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm sm:col-span-2">
                <p className="text-2xl font-bold text-blue-700">Local expertise</p>
                <p className="mt-1 text-sm text-gray-600">We know the neighborhoods, the trends, and the best opportunities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EstateList />
    </div>
  )
}

export default Homepage
