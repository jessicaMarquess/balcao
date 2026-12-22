import './assets/globals.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import { nomeLoja, pontoDaChave } from './marca'

if (pontoDaChave) {
  document.documentElement.dataset.tema = 'ponto'
  document.title = nomeLoja
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
