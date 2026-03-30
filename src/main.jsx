import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoalProvider } from './contexts/GoalContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoalProvider>
      <App />
    </GoalProvider>
  </StrictMode>,
)
