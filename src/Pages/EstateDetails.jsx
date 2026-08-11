import React, { useContext } from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaMoneyCheckAlt } from 'react-icons/fa'
import ContactAgent from '../Components/ContactAgent.jsx'
import MortgageCalculator from '../Components/MortgageCalculator.jsx';
import { useAuth } from '../Context/authcontext.jsx';
import { HomeContext } from '../Context/HomeContext.jsx';

function EstateDetails() {
  const { allHomes } = useContext(HomeContext)
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const { id } = useParams()

  // Add a defensive check to ensure allHomes is available before using .find()
  const home = allHomes ? allHomes.find((h) => h.id === parseInt(id)) : null;

  if (!home) {
    // This will now handle both the "property not found" case and the initial render case where context might not be ready.
    return <div className="py-24 text-center text-2xl">Property not found. <Link to="/" className="text-blue-700 hover:underline">Go back home</Link></div>
  }

  return (
    <section className="py-12">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">{home.title}</h1>
          <p className="mt-2 flex items-center gap-2 text-lg text-gray-600"><FaMapMarkerAlt /> {home.address}</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-slate-100 via-stone-100 to-gray-200 p-3 shadow-inner">
              <img src={home.image} alt={home.title} className="h-[420px] w-full rounded-lg object-cover shadow-sm" />
            </div>
            <div className="mt-8">
              <h3 className="mb-4 text-2xl font-semibold">Description</h3>
              <p className="text-gray-700">{home.description}</p>
            </div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-lg">
            {home.status === 'for-rent' ? (
              <p className="mb-4 text-3xl font-bold text-blue-600">${home.rent?.toLocaleString()}/mo</p>
            ) : (
              <p className="mb-4 text-3xl font-bold text-blue-700">${home.price.toLocaleString()}</p>
            )}
            <div className="space-y-4 text-gray-700">
              <p className="flex items-center gap-3"><FaBed className="text-blue-700" /> <span>{home.bedrooms} Bedrooms</span></p>
              <p className="flex items-center gap-3"><FaBath className="text-blue-700" /> <span>{home.bathrooms} Bathrooms</span></p>
              <p className="flex items-center gap-3"><FaRulerCombined className="text-blue-700" /> <span>{home.area} sq ft</span></p>
              {home.status !== 'for-rent' && (
                <div className="border-t pt-4">
                  <p className="flex items-center gap-3 font-semibold"><FaMoneyCheckAlt className="text-blue-700" /> <span>Accepted Financing:</span></p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(home.financingOptions || ['Conventional', 'Cash']).map(option => (
                      <span key={option} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">{option}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="mt-8 border-t pt-6">
              <div className="flex items-center gap-4">
                <img
                  src={home.agent?.image || 'https://via.placeholder.com/80'}
                  alt={home.agent?.name || 'Agent'}
                  className="h-20 w-20 rounded-full object-cover"
                />
                <div className="flex-grow">
                  <p className="text-xl font-bold text-gray-900">{home.agent?.name || 'Joash Properties'}</p>
                  <p className="text-sm text-gray-500">Listing Agent</p>
                  <div className="mt-1 text-sm font-semibold text-gray-700">
                    <p>{home.agent?.phone || '(123) 456-7890'}</p>
                    <p>{home.agent?.email || 'joashproperties@gmail.com'}</p>
                  </div>
                </div>
              </div>
              {isAuthenticated ? (
                <div className="mt-6">
                  <ContactAgent
                    agentEmail={home.agent?.email || 'joashproperties@gmail.com'}
                    propertyName={home.title}
                  />
                </div>
              ) : (
                <div className="mt-6">
                  <Link 
                    to="/login"
                    state={{ from: location }}
                    className="block w-full text-center py-3 px-4 bg-blue-800 text-white font-semibold rounded-lg shadow-md hover:bg-blue-900 transition-colors"
                  >Contact Agent</Link>
                </div>
              )}
              {home.status !== 'for-rent' && (
                <MortgageCalculator price={home.price} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EstateDetails