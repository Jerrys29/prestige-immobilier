
import React, { useState, useEffect } from 'react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setIsVisible(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-[110] p-6 animate-fade-in-up">
      <div className="container mx-auto">
        <div className="bg-white rounded-[32px] p-8 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <h4 className="text-xl font-display font-bold text-primary mb-2">🍪 Votre expérience sur mesure</h4>
            <p className="text-gray-500 text-sm">Nous utilisons des cookies pour améliorer votre expérience, analyser le trafic et personnaliser le contenu selon vos préférences.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setIsVisible(false)} className="text-gray-400 text-sm font-bold hover:text-primary transition-colors">Refuser</button>
            <button onClick={handleAccept} className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-sm shadow-xl hover:bg-opacity-95 transition-all">Tout accepter</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
