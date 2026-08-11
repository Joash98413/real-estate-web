import React, { useContext } from 'react'
import { HomeContext } from '../Context/HomeContext.jsx'
import { Link } from 'react-router-dom'
import { FaBed, FaBath } from 'react-icons/fa'

function EstateList() {
  const { homes } = useContext(HomeContext)

  if (homes.length === 0) {
    return <div className="mx-auto max-w-5xl px-4 py-8 text-center text-gray-500">Sorry, no properties match your search.</div>
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Search results</h2>
          <p className="mt-2 text-lg text-gray-600">Showing {homes.length} properties that match your preferences.</p>
        </div>
        <div className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">Search filters update instantly on submit</div>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {homes.map((home) => (
          <div key={home.id} className="overflow-hidden rounded-lg bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
            <div className="bg-gradient-to-br from-slate-100 via-stone-100 to-gray-200 p-3">
              <img src={home.image} alt={home.title} className="h-56 w-full rounded-lg object-cover shadow-sm" />
            </div>
            <div className="p-4">
              <div className="mb-2 flex items-baseline justify-between">
                <span className="rounded-full bg-blue-200 px-2 py-1 text-xs font-semibold uppercase text-blue-800">{home.type}</span>
                <span className="font-bold text-blue-700">${home.price.toLocaleString()}</span>
              </div>
              <Link to={`/home/${home.id}`} className="text-lg font-semibold text-gray-800 hover:text-blue-700">{home.title}</Link>
              <p className="mt-1 text-sm text-gray-600">{home.address}</p>
              <div className="mt-4 flex items-center gap-4 text-gray-700">
                <span className="flex items-center gap-2"><FaBed /> {home.bedrooms} Beds</span>
                <span className="flex items-center gap-2"><FaBath /> {home.bathrooms} Baths</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EstateList