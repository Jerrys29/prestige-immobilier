
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2">
            <a href="#/" className="flex items-center gap-2 mb-8">
              <div className="bg-white p-1 rounded">
                 <div className="text-primary font-display text-2xl font-bold">P</div>
              </div>
              <span className="text-2xl font-display font-bold">Prestige <span className="text-accent">Immobilier</span></span>
            </a>
            <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
              Votre partenaire de confiance pour l'immobilier d'exception sur la Côte d'Azur depuis 2009. Discrétion, excellence et service sur mesure.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-accent" />
                <span>123 Promenade des Anglais, 06000 Nice</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-accent" />
                <span>01 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-accent" />
                <span>contact@prestige-immo.fr</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-8">Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#/" className="hover:text-accent transition-colors">Achat</a></li>
              <li><a href="#/sell" className="hover:text-accent transition-colors">Vente</a></li>
              <li><a href="#/rent" className="hover:text-accent transition-colors">Location</a></li>
              <li><a href="#/estimate" className="hover:text-accent transition-colors">Estimation</a></li>
              <li><a href="#/rent" className="hover:text-accent transition-colors">Gestion</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-8">L'Agence</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#/agency" className="hover:text-accent transition-colors">Qui sommes-nous</a></li>
              <li><a href="#/agency" className="hover:text-accent transition-colors">Notre équipe</a></li>
              <li><a href="#/careers" className="hover:text-accent transition-colors">Recrutement</a></li>
              <li><a href="#/blog" className="hover:text-accent transition-colors">Blog</a></li>
              <li><a href="#/faq" className="hover:text-accent transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-8">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 text-sm">
            © 2024 Prestige Immobilier. Tous droits réservés. Carte pro n°CPI 0605 2024 000 000 123.
          </p>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#/legal" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#/legal" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#/faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
