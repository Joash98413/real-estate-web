import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from '/src/Pages/Homepage.jsx'; // Corrected path for consistency
import EstateDetails from '/src/Pages/EstateDetails.jsx';
import LoginPage from '/src/Pages/LoginPage.jsx';
import { AuthProvider } from '/src/Context/authcontext.jsx';
import { HomeProvider } from '/src/Context/homecontext.jsx'; // Use a named import
import Navbar from '/src/Components/Navbar';
import Footer from '/src/Components/Footer';

// You would also import other pages here
// import PropertiesPage from './pages/PropertiesPage';
// import AboutPage from './pages/AboutPage';
// import ContactPage from './pages/ContactPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <HomeProvider>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/properties/:id" element={<EstateDetails />} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </main>
          <Footer />
        </HomeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;