import React from 'react';
import { useParams } from 'react-router-dom';

const PropertyDetailsPage = () => {
  // The `useParams` hook reads the dynamic :id from the URL
  const { id } = useParams();

  // In a real app, you would use this `id` to fetch the property data
  // from an API or a local data source.

  return (
    <div>
      <h1>Property Details</h1>
      <p>Showing details for property with ID: <strong>{id}</strong></p>
      {/* You would render the full property details here */}
    </div>
  );
};

export default PropertyDetailsPage;