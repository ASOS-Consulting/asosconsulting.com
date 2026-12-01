import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { assetUrl } from './assetUrl.js'

// Hero background lives in public/; absolute CSS urls ignore Vite base, so set it here.
document.documentElement.style.setProperty(
  '--hero-bg-image',
  `url('${assetUrl('images/hero-section-bg.png')}')`,
)

// Vite BASE_URL always ends with "/"; BrowserRouter basename should not (except root).
const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '/'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={basename === '/' ? undefined : basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
