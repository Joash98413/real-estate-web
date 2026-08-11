import React from 'react'
import Navbar from './Components/Navbar'
import Homepage from './Pages/Homepage'
import EstateDetails from './Pages/EstateDetails'
import PropertiesPage from './Pages/PropertiesPage'
import AboutPage from './Pages/AboutPage'
import ContactPage from './Pages/ContactPage'
import MissionPage from './Pages/MissionPage'
import LoginPage from './Pages/LoginPage'
import NotFoundPage from './Pages/NotFoundPage' // Assuming NotFoundPage is in src/Pages
import Footer from './Components/Footer'
import { Routes, Route } from 'react-router-dom'
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/mission" element={<MissionPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home/:id" element={<EstateDetails />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App