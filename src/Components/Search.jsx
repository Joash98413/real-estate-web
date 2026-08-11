import React, { useContext, useState } from 'react'
import { FaBed, FaDollarSign, FaHome, FaMapMarkerAlt, FaSearch } from 'react-icons/fa'
import { HomeContext } from '../Context/HomeContext.jsx'

function Search() {
  const { setSearchFilters: setGlobalFilters } = useContext(HomeContext)
  const [localFilters, setLocalFilters] = useState({
    location: 'default',
    country: 'default',
    propertyType: 'default',
    bedrooms: 'default',
    priceRange: 'default',
  })

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setLocalFilters((prev) => ({ ...prev, [name]: value }))
  }

  const handleSearch = (e) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const nextFilters = {
      location: formData.get('location') || 'default',
      country: formData.get('country') || 'default',
      propertyType: formData.get('propertyType') || 'default',
      bedrooms: formData.get('bedrooms') || 'default',
      priceRange: formData.get('priceRange') || 'default',
    }

    setLocalFilters(nextFilters)
    setGlobalFilters(nextFilters)
  }

  const handleReset = () => {
    const resetFilters = {
      location: 'default',
      country: 'default',
      propertyType: 'default',
      bedrooms: 'default',
      priceRange: 'default',
    }

    setLocalFilters(resetFilters)
    setGlobalFilters(resetFilters)
  }

  return (
    <div className="mx-auto mb-12 w-full max-w-6xl px-4">
      <form onSubmit={handleSearch} className="flex flex-col gap-3 rounded-lg bg-white p-4 shadow-lg md:flex-row md:flex-wrap md:items-center md:gap-2 md:p-3">
        {/* Location */}
        <div className="flex w-full min-w-[280px] md:min-w-[340px] flex-none items-center gap-3 border-b px-2 py-2 md:border-b-0 md:border-r md:py-1">
          <FaMapMarkerAlt className="text-xl text-blue-700" />
          <div>
            <p className="text-sm text-gray-500">Location</p>
            <select name="location" value={localFilters.location} onChange={handleFilterChange} className="w-full cursor-pointer appearance-none bg-transparent pr-8 text-base font-semibold text-gray-800 focus:outline-none">
              <option value="default">Select a location</option>
              <option value="Downtown">Downtown</option>
              <option value="Suburbs">Suburbs</option>
              <option value="Riverside">Riverside</option>
            </select>
          </div>
        </div>

        {/* Country */}
        <div className="flex w-full min-w-[280px] md:min-w-[340px] flex-none items-center gap-3 border-b px-4 py-2 md:border-b-0 md:border-r md:py-1">
          <FaMapMarkerAlt className="text-xl text-blue-700" />
          <div>
            <p className="text-sm text-gray-500">Country</p>
            <select name="country" value={localFilters.country} onChange={handleFilterChange} className="w-full cursor-pointer appearance-none bg-transparent pr-12 text-base font-semibold text-gray-800 focus:outline-none">
              <option value="default">Select a country</option>
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>
          </div>
        </div>

        {/* Property Type */}
        <div className="flex w-full min-w-[280px] md:min-w-[340px] flex-none items-center gap-3 border-b px-4 py-2 md:border-b-0 md:border-r md:py-1">
          <FaHome className="text-xl text-blue-700" />
          <div>
            <p className="text-sm text-gray-500">Property Type</p>
            <select name="propertyType" value={localFilters.propertyType} onChange={handleFilterChange} className="w-full cursor-pointer appearance-none bg-transparent pr-12 text-base font-semibold text-gray-800 focus:outline-none">
              <option value="default">Select property type</option>
              <option value="Apartment">Apartment</option>
              <option value="Bungalow">Bungalow</option>
              <option value="Commercial">Office</option>
              <option value="House">House</option>
              <option value="Mansion">Mansion</option>
              <option value="Penthouse">Penthouse</option>
            </select>
          </div>
        </div>

        {/* Beds */}
        <div className="flex w-full min-w-[280px] md:min-w-[340px] flex-none items-center gap-3 border-b px-4 py-2 md:border-b-0 md:border-r md:py-1">
          <FaBed className="text-xl text-blue-700" />
          <div>
            <p className="text-sm text-gray-500">Beds</p>
            <select name="bedrooms" value={localFilters.bedrooms} onChange={handleFilterChange} className="w-full cursor-pointer appearance-none bg-transparent pr-12 text-base font-semibold text-gray-800 focus:outline-none">
              <option value="default">Any</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4+">4+</option>
            </select>
          </div>
        </div>

        {/* Price Range */}
        <div className="flex w-full min-w-[280px] md:min-w-[340px] flex-none items-center gap-3 px-4 py-2 md:py-1">
          <FaDollarSign className="text-xl text-blue-700" />
          <div>
            <p className="text-sm text-gray-500">Price Range</p>
            <select name="priceRange" value={localFilters.priceRange} onChange={handleFilterChange} className="w-full cursor-pointer appearance-none bg-transparent pr-12 text-base font-semibold text-gray-800 focus:outline-none">
              <option value="default">Select price range</option>
              <option value="0-50000">Under $50,000</option>
              <option value="50000-100000">$50,000 - $100,000</option>
              <option value="100000-200000">$100,000 - $200,000</option>
              <option value="200000+">Over $200,000</option>
            </select>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-2 md:w-auto md:flex-shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="hidden rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 md:inline-flex"
          >
            Clear
          </button>
          <button type="submit" className="flex h-12 w-full items-center justify-center rounded-lg bg-blue-800 px-6 text-white transition hover:bg-blue-900 md:w-auto md:px-5">
            <FaSearch className="text-xl" />
          </button>
        </div>
      </form>
    </div>
  )
}

export default Search
            