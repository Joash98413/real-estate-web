import React from 'react';
import { Link } from 'react-router-dom';
import { formatToUSD } from '../../currency';

const PropertyCard = ({ property }) => {
  // Make sure each property has a unique ID
  const { id, address, price, imageUrl, bedrooms, bathrooms } = property;

  // The entire card is a link to the property's detail page.
  // The URL is dynamic, based on the property's id.
  return (
    <Link to={`/properties/${id}`} className="block overflow-hidden rounded-lg shadow-lg">
      <div className="property-card bg-white">
        <img
          src={imageUrl}
          alt={`View of ${address}`}
          className="w-full h-48 object-cover transition-transform duration-300 ease-in-out hover:scale-105"
        />
        <div className="p-4">
          <h3 className="text-2xl font-bold text-gray-800">
            {formatToUSD(price)}
          </h3>
          <p className="mt-2 text-gray-600 truncate">{address}</p>
          <div className="mt-4 text-sm text-gray-500">
            <span>{bedrooms} bed</span>
            <span className="mx-2">|</span>
            <span>{bathrooms} bath</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;