import React from 'react';
import { Link } from 'react-router-dom';
import { FaBed, FaBath, FaMapMarkerAlt } from 'react-icons/fa';

const PropertyCard = ({ home }) => {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-300 hover:-translate-y-2">
      <div className="relative">
        <div className="bg-gradient-to-br from-slate-100 via-stone-100 to-gray-200 p-3">
          <Link to={`/home/${home.id}`}>
            <img src={home.image} alt={home.title} className="h-56 w-full rounded-lg object-cover shadow-sm" />
          </Link>
        </div>
        {home.listingType === 'rent' ? (
          <div className="absolute top-4 left-4 rounded-md bg-blue-500 px-3 py-1 text-sm font-semibold text-white">
            For Rent
          </div>
        ) : (
          <div className="absolute top-4 left-4 rounded-md bg-blue-500 px-3 py-1 text-sm font-semibold text-white">
            For Sale
          </div>
        )}
      </div>
      <div className="p-6">
        {home.listingType === 'rent' ? (
          <p className="text-2xl font-bold text-blue-600">${home.price?.toLocaleString()}/mo</p>
        ) : (
          <p className="text-2xl font-bold text-blue-700">${home.price?.toLocaleString()}</p>
        )}
        <h3 className="mt-2 text-xl font-semibold text-gray-800">
          <Link to={`/home/${home.id}`} className="hover:text-blue-700">{home.title}</Link>
        </h3>
        <p className="mt-1 flex items-center gap-2 text-gray-600">
          <FaMapMarkerAlt className="text-gray-400" /> {home.address}
        </p>
        <div className="mt-4 flex gap-4 border-t pt-4 text-gray-700">
          <p className="flex items-center gap-2"><FaBed className="text-blue-700" /> {home.bedrooms}</p>
          <p className="flex items-center gap-2"><FaBath className="text-blue-700" /> {home.bathrooms}</p>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;