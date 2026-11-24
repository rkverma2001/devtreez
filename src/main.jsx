import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import { initAnalytics } from './lib/analytics'
import { captureAttribution } from './lib/attribution'

// Before the first render, so the first page view and lead attribution are captured.
captureAttribution()
initAnalytics()

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
    <App />
  </BrowserRouter>
  </StrictMode>
)

// Production pages are pre-rendered (scripts/prerender.mjs), so hydrate them; the dev server serves an empty root.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
