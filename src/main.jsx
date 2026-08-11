import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { HomeContextProvider } from './Context/HomeContext.jsx'
import { AuthProvider } from './Context/authcontext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <HomeContextProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </HomeContextProvider>
  </BrowserRouter>
)
