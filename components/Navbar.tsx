
import React, { useState, useEffect } from 'react';
import { Heart, User, Phone, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Acheter', href: '#/' },
    { name: 'Louer', href: '#/rent' },
    { name: 'Vendre', href: '#/sell' },
    { name: 'Estimer', href: '#/estimate' },
    { name: "L'Agence", href: '#/agency' },
    { name: 'Blog', href: '#/blog' },
    { name: 'Contact', href: '#/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#/" className="flex items-center gap-2">
          <div className="bg-primary p-1 rounded">
             <div className="text-accent font-display text-2xl font-bold">P</div>
          </div>
          <span className={`text-xl font-display font-bold ${isScrolled ? 'text-primary' : 'text-white'}`}>
            Prestige <span className="text-accent">Immobilier</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href}
                className={`text-sm font-medium hover:text-accent transition-colors ${
                  isScrolled ? 'text-primary' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          <a href="#/account" className={`p-2 relative ${isScrolled ? 'text-primary' : 'text-white'}`}>
            <Heart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </a>
          <a href="#/account" className={`p-2 ${isScrolled ? 'text-primary' : 'text-white'}`}>
            <User className="w-5 h-5" />
          </a>
          <a 
            href="tel:+33123456789" 
            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-opacity-90 transition-all"
          >
            <Phone className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold whitespace-nowrap">01 23 45 67 89</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={`w-7 h-7 ${isScrolled ? 'text-primary' : 'text-white'}`} />
          ) : (
            <Menu className={`w-7 h-7 ${isScrolled ? 'text-primary' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6">
          <ul className="space-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  className="text-2xl font-display text-primary block border-b border-gray-100 pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto mb-10 space-y-4">
             <a 
              href="tel:+33123456789" 
              className="w-full flex justify-center items-center gap-2 bg-primary text-white py-4 rounded-lg"
            >
              <Phone className="w-5 h-5 text-accent" />
              <span className="font-bold">Appeler l'agence</span>
            </a>
            <div className="flex justify-center gap-8 text-primary">
              <a href="#/account" onClick={() => setIsMobileMenuOpen(false)}><Heart className="w-6 h-6" /></a>
              <a href="#/account" onClick={() => setIsMobileMenuOpen(false)}><User className="w-6 h-6" /></a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
