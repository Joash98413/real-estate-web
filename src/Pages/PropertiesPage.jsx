import React, { useContext, useState } from 'react';
import PropertyCard from '../Components/PropertyCard';
import { HomeContext } from '../Context/HomeContext.jsx';

const PropertiesPage = () => {
  const context = useContext(HomeContext);
  const homes = context?.homes || [];
  const [filter, setFilter] = useState('all'); // 'all', 'sale', 'rent'

  const filteredHomes = homes.filter(home => {
    if (filter === 'all') return true;
    return home.listingType === filter;
  });

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            {filter === 'all' ? 'All properties' : filter === 'rent' ? 'Available for Rent' : 'Available for Sale'}
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-xl text-gray-500">
            Showing {filteredHomes.length} available properties.
          </p>
        </div>
        <div className="mb-8 flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-full px-6 py-2 font-semibold transition ${filter === 'all' ? 'bg-blue-800 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('sale')}
            className={`rounded-full px-6 py-2 font-semibold transition ${filter === 'sale' ? 'bg-blue-800 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            For Sale
          </button>
          <button
            onClick={() => setFilter('rent')}
            className={`rounded-full px-6 py-2 font-semibold transition ${filter === 'rent' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            For Rent
          </button>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredHomes.map((home) => (
            <PropertyCard key={home.id} home={home} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesPage;