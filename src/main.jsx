import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/global.css'
import './styles/components.css'
import './styles/navbar.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/video.css'
import './styles/process.css'
import './styles/web.css'
import './styles/skills.css'
import './styles/contact.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
