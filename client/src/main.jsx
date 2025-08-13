import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthConetxt.jsx'
import { ExpenseProvider } from './context/ExpenseContext.jsx'

createRoot(document.getElementById('root')).render(
  
  <BrowserRouter>
  <AuthProvider>
    <ExpenseProvider>
    <StrictMode>
      <App />    
  </StrictMode>
  </ExpenseProvider>
  </AuthProvider>
  </BrowserRouter>
)
