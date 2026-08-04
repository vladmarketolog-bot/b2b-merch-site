import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { GeoProvider } from './context/GeoContext.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GeoProvider>
      <App />
    </GeoProvider>
  </React.StrictMode>,
)
