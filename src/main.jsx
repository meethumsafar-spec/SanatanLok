import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import {PaymentProvider} from './context/PaymentContext.jsx'
import { DonationPaymentProvider } from './context/DonationPaymentContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PaymentProvider>
          <DonationPaymentProvider>
            <App />
          </DonationPaymentProvider>
        </PaymentProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
