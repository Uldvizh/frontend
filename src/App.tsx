import './App.css'
import { useEffect, useState } from 'react';
import {Routes, Route} from "react-router-dom";
import Home from './pages/Home';
import Events from "./pages/Events";
import LoginAdmin from './pages/LoginAdmin';
import AfishaAdmin from './pages/AfishaAdmin';

function App() {
  const [isPreloaderVisible, setIsPreloaderVisible] = useState(true);
  const [isPreloaderLeaving, setIsPreloaderLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setIsPreloaderLeaving(true), 850);
    const removeTimer = window.setTimeout(() => setIsPreloaderVisible(false), 1300);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
        <div>
            <>
            
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/events" element={<Events/>}/>
                    <Route path="/afishaAdmin" element={<AfishaAdmin/>}/>
                    <Route path="/loginDev" element={<LoginAdmin/>}/>
                </Routes>
            </>
        </div>
        {isPreloaderVisible && (
          <div className={`site-preloader ${isPreloaderLeaving ? 'leaving' : ''}`} role="status" aria-live="polite">
            <div className="site-preloader-content">
              <span className="site-preloader-logo">УлДвиж</span>
              <span className="site-preloader-spinner" aria-hidden="true" />
              <span className="site-preloader-caption">Загружаем события города</span>
            </div>
          </div>
        )}
    </>
  )
}

export default App
