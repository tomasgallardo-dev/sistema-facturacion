// main.jsx
// Punto de entrada de la app: monta <App/> en el DOM dentro de React StrictMode.
// Se conecta con: App.jsx e index.css.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './styles/editorial.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
