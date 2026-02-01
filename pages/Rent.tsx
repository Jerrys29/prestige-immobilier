
import React, { useState } from 'react';
import { Search, Key, ShieldCheck, TrendingUp, CheckCircle, FileText, UserCheck, Smartphone } from 'lucide-react';
import { MOCK_PROPERTIES } from '../constants';
import PropertyCard from '../components/PropertyCard';

const Rent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tenant' | 'landlord'>('tenant');
  const rentalProperties = MOCK_PROPERTIES.filter(p => p.status === 'rent');

  return (
    <main className="pt-20">
      {/* Tabs Switcher */}
      <div className="bg-primary pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="bg-white/10 p-1 rounded-2xl backdrop-blur-md inline-flex">
              <button 
                onClick={() => setActiveTab('tenant')}
                className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                  activeTab === 'tenant' ? 'bg-accent text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                Je cherche une location
              </button>
              <button 
                onClick={() => setActiveTab('landlord')}
                className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                  activeTab === 'landlord' ? 'bg-accent text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                Je suis propriétaire bailleur
              </button>
            </div>
          </div>
        </div>
      </div>

      {activeTab === 'tenant' ? (
        <section className="animate-fade-in">
          {/* Hero Rent */}
          <div className="bg-primary py-24 text-white text-center">
            <div className="container mx-auto px-4">
              <h1 className="text-5xl font-display font-bold mb-6">Trouvez Votre <span className="text-accent italic">Location</span> Idéale</h1>
              <p className="text-gray-300 max-w-2xl mx-auto mb-12">Appartements, maisons, studios... Des biens de qualité sélectionnés pour vous sur toute la région.</p>
              
              <div className="max-w-4xl mx-auto bg-white p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4">
                <input type="text" placeholder="Où cherchez-vous ?" className="flex-1 p-4 bg-gray-50 rounded-xl text-primary focus:outline-none" />
                <select className="flex-1 p-4 bg-gray-50 rounded-xl text-primary focus:outline-none appearance-none">
                  <option>Tous types</option>
                  <option>Studio</option>
                  <option>Appartement</option>
                  <option>Maison</option>
                </select>
                <button className="bg-accent text-white px-10 py-4 rounded-xl font-bold">Rechercher</button>
              </div>
            </div>
          </div>

          <div className="py-24 container mx-auto px-4">
            <h2 className="text-3xl font-display font-bold text-primary mb-12">Dernières Opportunités</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rentalProperties.map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          </div>

          <div className="py-24 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="bg-white p-12 rounded-[40px] shadow-lg flex flex-col md:flex-row items-center gap-12">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                  <TrendingUp className="w-10 h-10 text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold mb-4">Créez Votre Alerte Location</h3>
                  <p className="text-gray-500">Recevez par email les nouvelles annonces correspondant à vos critères avant tout le monde.</p>
                </div>
                <div className="flex-1 flex gap-4 w-full">
                  <input type="email" placeholder="Votre email" className="flex-1 p-4 bg-gray-50 rounded-xl focus:outline-none" />
                  <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold">M'alerter</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="animate-fade-in">
          {/* Hero Landlord */}
          <div className="relative py-32 overflow-hidden bg-dark">
             <div className="absolute inset-0 opacity-20">
               <img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb81?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Landlord" />
             </div>
             <div className="container mx-auto px-4 relative z-10">
               <div className="max-w-2xl text-white">
                 <h1 className="text-5xl font-display font-bold mb-6">Louez Votre Bien <br/>en Toute <span className="text-accent italic">Sérénité</span></h1>
                 <p className="text-xl text-gray-300 mb-12">Gestion locative complète ou simple mise en location, nous nous occupons de tout pour maximiser votre rendement.</p>
                 <div className="flex flex-col sm:flex-row gap-4">
                   <button className="bg-accent text-white px-8 py-4 rounded-xl font-bold text-lg">Estimer mon loyer</button>
                   <button className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg backdrop-blur-md">Nos services</button>
                 </div>
               </div>
             </div>
          </div>

          {/* Pricing Tables */}
          <div className="py-24 bg-white">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {[
                  { title: 'Mise en Location', price: '1 mois', note: 'de loyer HT', items: ['Estimation loyer', 'Photos pro', 'Diffusion portails', 'Sélection candidats', 'Rédaction bail'] },
                  { title: 'Gestion Complète', price: '7%', note: 'du loyer HT/mois', featured: true, items: ['Tout le pack Mise en Location', 'Encaissement loyers', 'Régularisation charges', 'Gestion impayés', 'Espace propriétaire'] },
                  { title: 'Gestion Premium', price: '9%', note: 'du loyer HT/mois', items: ['Tout le pack Gestion Complète', 'Garantie Loyers Impayés', 'Protection juridique', 'Visite annuelle', 'Conseiller dédié'] }
                ].map((plan, i) => (
                  <div key={i} className={`p-10 rounded-[40px] border transition-all ${
                    plan.featured ? 'border-accent bg-primary text-white scale-105 shadow-2xl' : 'border-gray-100 bg-white'
                  }`}>
                    <h3 className="text-2xl font-display font-bold mb-2">{plan.title}</h3>
                    <div className="mb-8">
                      <span className={`text-4xl font-bold ${plan.featured ? 'text-accent' : 'text-primary'}`}>{plan.price}</span>
                      <p className="text-sm opacity-60">{plan.note}</p>
                    </div>
                    <ul className="space-y-4 mb-10">
                      {plan.items.map((item, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm">
                          <CheckCircle className={`w-4 h-4 ${plan.featured ? 'text-accent' : 'text-green-500'}`} /> {item}
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                      plan.featured ? 'bg-accent text-white' : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                    }`}>Choisir cette formule</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default Rent;
