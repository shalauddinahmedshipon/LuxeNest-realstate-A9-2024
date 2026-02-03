import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  RouterProvider
} from "react-router-dom";
import './index.css'
import router from './Routers/Router';
import AuthProvider from './Providers/AuthProvider';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { HelmetProvider } from 'react-helmet-async';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <AuthProvider>
    
    <HelmetProvider>
    <RouterProvider router={router} />
   <ToastContainer />
    </HelmetProvider>
    
   </AuthProvider>
  </React.StrictMode>,
)
