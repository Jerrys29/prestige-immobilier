
import React, { useState } from 'react';
import { Search, MapPin, Building, Euro, ArrowRight, CheckCircle, Quote, Star, Users, Briefcase, GraduationCap } from 'lucide-react';
import { MOCK_PROPERTIES, NEIGHBORHOODS, SERVICES } from '../constants';
import PropertyCard from '../components/PropertyCard';

const Home: React.FC = () => {
  const [searchType, setSearchType] = useState<'buy' | 'rent'>('buy');
  const featured = MOCK_PROPERTIES.slice(0, 3);

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/1031/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight animate-fade-in-up">
              L'excellence immobilière <br />
              <span className="text-accent italic font-normal underline decoration-accent/30">sur mesure</span>
            </h1>
            <p className="text-xl text-gray-200 mb-10 max-w-xl animate-fade-in-up delay-100">
              Découvrez notre collection exclusive de propriétés d'exception dans les quartiers les plus prisés.
            </p>

            <div className="bg-white/95 backdrop-blur-md p-2 rounded-xl shadow-2xl max-w-4xl text-primary animate-fade-in-up delay-200">
              <div className="flex gap-4 p-2 border-b border-gray-100 mb-4">
                <button 
                  onClick={() => setSearchType('buy')}
                  className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${
                    searchType === 'buy' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  Acheter
                </button>
                <button 
                   onClick={() => setSearchType('rent')}
                  className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${
                    searchType === 'rent' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  Louer
                </button>
              </div>

              <div className="flex flex-col md:flex-row gap-4 p-2">
                <div className="flex-1 space-y-1">
                  <label className="text-[10px] font-bold uppercase text-gray-400 px-1">Localisation</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                    <input 
                      type="text" 
                      placeholder="Nice, Cannes, Villefranche..." 
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="flex-1 space-y-1">
                  <label className="text-[10px] font-bold uppercase text-gray-400 px-1">Type de bien</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                    <select className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg text-sm appearance-none focus:outline-none">
                      <option>Tous types</option>
                      <option>Villa</option>
                      <option>Appartement</option>
                      <option>Penthouse</option>
                    </select>
                  </div>
                </div>

                <div className="flex-1 space-y-1">
                  <label className="text-[10px] font-bold uppercase text-gray-400 px-1">Budget Max</label>
                  <div className="relative">
                    <Euro className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                    <select className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg text-sm appearance-none focus:outline-none">
                      <option>Indifférent</option>
                      <option>500 000 €</option>
                      <option>1 000 000 €</option>
                      <option>2 000 000 €+</option>
                    </select>
                  </div>
                </div>

                <button className="bg-accent text-white px-8 py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all shadow-lg hover:shadow-accent/40 md:w-auto w-full">
                  <Search className="w-5 h-5" />
                  <span>Rechercher</span>
                </button>
              </div>
            </div>
            
            <div className="mt-8 flex gap-8">
              <div className="text-center">
                <span className="block text-2xl font-bold text-accent">500+</span>
                <span className="text-xs text-gray-300 uppercase tracking-widest">Biens</span>
              </div>
              <div className="text-center">
                <span className="block text-2xl font-bold text-accent">15+</span>
                <span className="text-xs text-gray-300 uppercase tracking-widest">Années</span>
              </div>
              <div className="text-center">
                <span className="block text-2xl font-bold text-accent">2500+</span>
                <span className="text-xs text-gray-300 uppercase tracking-widest">Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4 block">Sélection</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Biens d'Exception</h2>
            </div>
            <a href="#/search" className="group flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors mt-6 md:mt-0">
              Voir toute la collection <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4 block">Notre Expertise</span>
            <h2 className="text-4xl font-display font-bold text-primary mb-6">Un Accompagnement Sur Mesure</h2>
            <p className="text-gray-500">De l'estimation à la signature finale, nos experts vous guident avec discrétion et professionnalisme.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border border-gray-100">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <div className="text-accent font-bold text-2xl">0{idx + 1}</div>
                </div>
                <h3 className="text-xl font-display font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">{service.description}</p>
                <a href="#" className="inline-flex items-center gap-2 text-accent text-sm font-bold hover:gap-3 transition-all">
                  Découvrir <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <span className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4 block">Explorez</span>
            <h2 className="text-4xl font-display font-bold text-primary">Nos Secteurs de Prédilection</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[600px]">
            <div className="md:col-span-2 relative group overflow-hidden rounded-2xl">
              <img src={NEIGHBORHOODS[0].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-white text-3xl font-display font-bold mb-1">{NEIGHBORHOODS[0].name}</h3>
                <p className="text-accent font-bold">{NEIGHBORHOODS[0].count} propriétés</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl">
              <img src={NEIGHBORHOODS[1].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-display font-bold">{NEIGHBORHOODS[1].name}</h3>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl">
               <img src={NEIGHBORHOODS[2].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-display font-bold">{NEIGHBORHOODS[2].name}</h3>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl md:col-span-1">
               <img src={NEIGHBORHOODS[3].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-display font-bold">{NEIGHBORHOODS[3].name}</h3>
              </div>
            </div>
             <div className="relative group overflow-hidden rounded-2xl md:col-span-1">
               <img src={NEIGHBORHOODS[4].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-display font-bold">{NEIGHBORHOODS[4].name}</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5">
           <Quote className="w-64 h-64" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4 block">Avis Clients</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Ce qu'ils disent de <br /> Prestige Immobilier</h2>
              <div className="flex items-center gap-6 mb-12">
                <div className="flex text-accent">
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <span className="text-xl border-l border-white/20 pl-6"><strong>4.9/5</strong> score moyen</span>
              </div>
              <button className="bg-accent text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all">
                Voir tous les témoignages
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/20">
               <Quote className="text-accent w-10 h-10 mb-6" />
               <p className="text-2xl font-display leading-relaxed mb-8 italic">
                 "Une équipe d'un professionnalisme rare. Ils ont su comprendre nos besoins immédiatement et nous ont trouvé une perle rare que nous n'aurions jamais vue ailleurs. Discrétion et efficacité totale."
               </p>
               <div className="flex items-center gap-4">
                 <img src="https://picsum.photos/id/1012/60/60" className="w-14 h-14 rounded-full border-2 border-accent" />
                 <div>
                   <p className="font-bold">Marie & Jean D.</p>
                   <p className="text-sm text-gray-400">Acquéreurs Villa, Nice Mont Boron</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action - Estimation */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="bg-gray-50 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <span className="bg-accent/10 text-accent px-4 py-1 rounded-full text-xs font-bold uppercase mb-6 inline-block">Gratuit & sans engagement</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Estimez votre bien en 2 minutes</h2>
              <p className="text-gray-500 mb-10 leading-relaxed text-lg">
                Notre algorithme exclusif et nos experts locaux analysent des milliers de données pour vous fournir une estimation précise et fiable.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-primary font-medium">
                  <CheckCircle className="text-accent w-5 h-5" /> Réponse détaillée sous 48h
                </li>
                <li className="flex items-center gap-3 text-primary font-medium">
                  <CheckCircle className="text-accent w-5 h-5" /> Basé sur les prix réels du marché
                </li>
                <li className="flex items-center gap-3 text-primary font-medium">
                  <CheckCircle className="text-accent w-5 h-5" /> Accompagnement stratégique inclus
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2 bg-primary p-12 flex flex-col justify-center">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <button type="button" className="bg-white/10 hover:bg-white text-white hover:text-primary py-4 rounded-xl border border-white/20 transition-all font-bold">Appartement</button>
                  <button type="button" className="bg-white/10 hover:bg-white text-white hover:text-primary py-4 rounded-xl border border-white/20 transition-all font-bold">Maison / Villa</button>
                </div>
                <input 
                  type="text" 
                  placeholder="Adresse du bien" 
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white focus:bg-white focus:text-primary focus:outline-none transition-all"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Surface (m²)" className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white focus:bg-white focus:text-primary transition-all" />
                  <select className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white focus:bg-white focus:text-primary transition-all appearance-none">
                    <option>Nombre de pièces</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5+</option>
                  </select>
                </div>
                <button className="w-full bg-accent text-white py-5 rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-accent/40 transition-all">
                  Lancer l'estimation gratuite
                </button>
                <p className="text-center text-white/40 text-xs">
                  Données protégées et confidentielles.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
