import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.tsx'
import { LanguageProvider } from './context/LanguageContext';
import {BrowserRouter} from "react-router-dom";

const routeSegments = window.location.pathname.split('/').filter(Boolean);
const isGitHubProjectPage = window.location.hostname.endsWith('.github.io') && routeSegments.length > 0;
const routerBasename = import.meta.env.BASE_URL === './'
  ? isGitHubProjectPage ? `/${routeSegments[0]}` : '/'
  : import.meta.env.BASE_URL;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={routerBasename}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
