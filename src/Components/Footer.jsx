import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Branding Section */}
          <div>
            <Link to="/" className="flex items-center gap-3 text-xl font-bold tracking-tight transition hover:text-blue-100 md:text-2xl">
              <span className="inline-block h-10 w-10 rounded-2xl bg-white/15 p-2 text-center text-lg leading-7">J</span>
              <span>Joash Properties</span>
            </Link>
            <p className="mt-4 text-sm text-gray-400">
              Discover your next chapter. From cozy starters to luxurious estates, we turn the dream of a perfect home into your reality.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider text-gray-300">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li>Nairobi, Kenya</li>
              <li>Real estate advisory & property viewing</li>
              <li className="pt-2"><a href="tel:+254798560609" className="hover:text-white">+254 798 560 609</a></li>
              <li><a href="mailto:joashproperties@gmail.com" className="hover:text-white">joashproperties@gmail.com</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider text-gray-300">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              <a href="https://facebook.com/joashproperties" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white"><span className="sr-only">Facebook</span><FaFacebook size={20} /></a>
              <a href="https://twitter.com/joashproperties" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white"><span className="sr-only">Twitter</span><FaTwitter size={20} /></a>
              <a href="https://instagram.com/joashproperties" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white"><span className="sr-only">Instagram</span><FaInstagram size={20} /></a>
              <a href="https://linkedin.com/company/joashproperties" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white"><span className="sr-only">LinkedIn</span><FaLinkedin size={20} /></a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Joash Properties.All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer