import './enquirySource';
import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { trackEnquiries } from './tracking'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
trackEnquiries()
