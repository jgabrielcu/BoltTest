import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { Home } from './routes/Home.jsx';
import { Activities } from './routes/Activities.jsx';
import { Learn } from './routes/Learn.jsx';
import { Multimedia } from './routes/Multimedia.jsx';
import { Map } from './routes/Map.jsx';
import { About } from './routes/About.jsx';
import { router } from './utils/router.js';

function App() {
  const [currentRoute, setCurrentRoute] = useState('/');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = router.subscribe((route) => {
      setCurrentRoute(route);
      setIsMobileMenuOpen(false); // Close mobile menu on route change
    });

    return unsubscribe;
  }, []);

  const handleNavigate = (path) => {
    router.navigate(path);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const renderCurrentRoute = () => {
    switch (currentRoute) {
      case '/':
        return <Home onNavigate={handleNavigate} />;
      case '/actividades':
        return <Activities onNavigate={handleNavigate} />;
      case '/aprende':
        return <Learn onNavigate={handleNavigate} />;
      case '/multimedia':
        return <Multimedia onNavigate={handleNavigate} />;
      case '/mapa':
        return <Map onNavigate={handleNavigate} />;
      case '/acerca':
        return <About onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={toggleMobileMenu}
      />
      
      <main>
        {renderCurrentRoute()}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;