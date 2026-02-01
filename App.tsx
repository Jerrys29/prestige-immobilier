
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PropertyDetail from './pages/PropertyDetail';
import Sell from './pages/Sell';
import Estimate from './pages/Estimate';
import Rent from './pages/Rent';
import Agency from './pages/Agency';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';
import Account from './pages/Account';
import Legal from './pages/Legal';
import Careers from './pages/Careers';
import ChatWidget from './components/ChatWidget';
import CookieBanner from './components/CookieBanner';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderContent = () => {
    if (currentPath === '#/' || currentPath === '') return <Home />;
    if (currentPath.startsWith('#/property/')) return <PropertyDetail />;
    if (currentPath === '#/sell') return <Sell />;
    if (currentPath === '#/estimate') return <Estimate />;
    if (currentPath === '#/rent') return <Rent />;
    if (currentPath === '#/agency') return <Agency />;
    if (currentPath === '#/contact') return <Contact />;
    if (currentPath === '#/blog') return <Blog />;
    if (currentPath === '#/faq') return <FAQ />;
    if (currentPath.startsWith('#/account')) return <Account />;
    if (currentPath === '#/legal') return <Legal />;
    if (currentPath === '#/careers') return <Careers />;

    return <Home />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        {renderContent()}
      </div>
      <Footer />
      <ChatWidget />
      <CookieBanner />
    </div>
  );
};

export default App;
