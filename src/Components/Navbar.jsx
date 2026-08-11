import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="bg-blue-800 text-white shadow-xl shadow-blue-900/20">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-4 max-w-7xl">
        <Link to="/" className="flex items-center gap-3 text-xl font-bold tracking-tight transition hover:text-blue-100 md:text-2xl">
          <span className="inline-block h-10 w-10 rounded-2xl bg-white/15 p-2 text-center text-lg leading-7">J</span>
          <span>Joash Properties</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link to="/" className="transition hover:text-blue-100">Home</Link>
          <Link to="/about" className="transition hover:text-blue-100">About</Link>
          <Link to="/properties" className="transition hover:text-blue-100">Properties</Link>
          <Link to="/mission" className="transition hover:text-blue-100">Mission</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100/90"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar