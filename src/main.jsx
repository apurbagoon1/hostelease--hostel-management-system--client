import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router";
import './index.css'
import { router } from './router/router';
import AuthProvider from './contexts/AuthProvider';
import AosInit from './pages/shared/AosInit';

createRoot(document.getElementById('root')).render(
  <StrictMode>  
      <AuthProvider>
        <AosInit></AosInit>
        <RouterProvider router={router} />
      </AuthProvider>   
  </StrictMode>,
)
