import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Landingpage1 from './Landingpage1.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Landingpage1/>
  </StrictMode>,
)
