import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router"
import {Toaster} from "react-hot-toast";

import axios from "axios";

axios.defaults.baseURL = "http://localhost:5001/api";
axios.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
          <App />
          <Toaster/>
      </BrowserRouter>
  </StrictMode>,
)
