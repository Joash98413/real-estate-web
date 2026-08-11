import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="mt-4 text-2xl font-semibold text-gray-600">Page Not Found</p>
      <p className="mt-2 text-gray-500">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link to="/" className="mt-8 rounded-lg bg-blue-800 px-6 py-3 font-semibold text-white transition hover:bg-blue-900">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;