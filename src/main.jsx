
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import LandingPage from './pages/LandingPage.jsx'
import TextRotateTest from './pages/TextRotateTest.jsx'
import AuthPage from './pages/AuthPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<App />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/text-rotate" element={<TextRotateTest />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
