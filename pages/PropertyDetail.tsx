
import React, { useState } from 'react';
import { useParams } from 'react-router';
import { MOCK_PROPERTIES } from '../constants';
import { MapPin, Maximize, Bed, Bath, TreePine, Phone, Mail, Calendar, Share2, Heart, Printer, CheckCircle2, Info, ChevronRight, ArrowLeft } from 'lucide-react';

const PropertyDetail: React.FC = () => {
  const { id } = useParams();
  const property = MOCK_PROPERTIES.find(p => p.id === id) || MOCK_PROPERTIES[0];
  const [activeImage, setActiveImage] = useState(0);

  return (
    <main className="pt-24 pb-12 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <a href="#/" className="hover:text-accent">Accueil</a>
          <ChevronRight className="w-4 h-4" />
          <a href="#/search" className="hover:text-accent">Acheter</a>
          <ChevronRight className="w-4 h-4" />
          <span className="text-primary font-medium">{property.title}</span>
        </nav>

        {/* Hero Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-10 h-[600px]">
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden group">
            <img src={property.images[activeImage]} className="w-full h-full object-cover" alt="Main" />
            <button className="absolute top-6 left-6 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-primary text-sm font-bold shadow-lg">
              <ArrowLeft className="w-4 h-4" /> Retour
            </button>
            <div className="absolute bottom-6 left-6 flex gap-2">
               <span className="bg-accent text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">Exclusivité</span>
               <span className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">Villa</span>
            </div>
          </div>
          <div className="lg:col-span-4 grid grid-rows-2 gap-4 h-full">
            {property.images.slice(1, 3).map((img, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden group">
                <img src={img} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" onClick={() => setActiveImage(i+1)} />
                {i === 1 && property.images.length > 3 && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold text-xl pointer-events-none">
                    +{property.images.length - 3} photos
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <header className="bg-white p-10 rounded-3xl shadow-sm mb-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4 leading-tight">{property.title}</h1>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>{property.location} • Réf. {property.ref}</span>
                  </div>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-4xl font-display font-bold text-primary mb-1">{property.price.toLocaleString()} €</p>
                  <p className="text-gray-400 text-sm">{(property.price / property.surface).toFixed(0)} € / m²</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                    <Maximize className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-400">Surface</p>
                    <p className="font-bold text-primary">{property.surface} m²</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                    <TreePine className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-400">Terrain</p>
                    <p className="font-bold text-primary">{property.landSurface} m²</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                    <Bed className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-400">Chambres</p>
                    <p className="font-bold text-primary">{property.bedrooms} ch.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                    <Bath className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-400">Bains</p>
                    <p className="font-bold text-primary">{property.bathrooms} sdb</p>
                  </div>
                </div>
              </div>
            </header>

            <section className="bg-white p-10 rounded-3xl shadow-sm mb-8">
              <h2 className="text-2xl font-display font-bold text-primary mb-6">Description</h2>
              <div className="text-gray-600 leading-relaxed space-y-4">
                <p>{property.description}</p>
                <p>Découvrez ce bien unique qui allie modernité et authenticité. Situé dans l'un des quartiers les plus calmes de la ville, il offre une tranquillité absolue tout en restant à proximité immédiate des commodités.</p>
              </div>
            </section>

            <section className="bg-white p-10 rounded-3xl shadow-sm mb-8">
              <h2 className="text-2xl font-display font-bold text-primary mb-8">Prestations & Équipements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Performance Charts (Simple representation) */}
            <section className="bg-white p-10 rounded-3xl shadow-sm mb-8">
              <h2 className="text-2xl font-display font-bold text-primary mb-8">Diagnostics énergétiques</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="font-bold text-primary flex items-center gap-2">
                    <Info className="w-4 h-4 text-accent" /> Consommation Énergie (DPE)
                  </h3>
                  <div className="flex flex-col gap-1">
                    {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(letter => (
                      <div key={letter} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold ${
                        property.energyClass === letter ? 'bg-primary text-white scale-105' : 'bg-gray-100 text-gray-400 opacity-50'
                      }`}>
                        <span className="w-4">{letter}</span>
                        <div className="flex-1 h-1 bg-current opacity-20 rounded" />
                        {property.energyClass === letter && <span>{property.energyClass === 'A' ? '≤ 50' : '51 - 90'} kWh/m²/an</span>}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-primary flex items-center gap-2">
                    <Info className="w-4 h-4 text-accent" /> Émissions GES
                  </h3>
                   <div className="flex flex-col gap-1">
                    {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(letter => (
                      <div key={letter} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold ${
                        property.gesClass === letter ? 'bg-primary text-white scale-105' : 'bg-gray-100 text-gray-400 opacity-50'
                      }`}>
                        <span className="w-4">{letter}</span>
                        <div className="flex-1 h-1 bg-current opacity-20 rounded" />
                        {property.gesClass === letter && <span>{property.gesClass === 'A' ? '≤ 5' : '6 - 10'} kg/m²/an</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-4 mb-8">
                  <img src={property.agent.photo} className="w-16 h-16 rounded-2xl object-cover" alt="Agent" />
                  <div>
                    <h3 className="font-display font-bold text-primary text-lg">{property.agent.name}</h3>
                    <p className="text-accent text-sm font-medium">{property.agent.role}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <a href={`tel:${property.agent.phone}`} className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-opacity-95 transition-all">
                    <Phone className="w-5 h-5 text-accent" /> {property.agent.phone}
                  </a>
                  <button className="w-full bg-white border-2 border-primary text-primary py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-primary hover:text-white transition-all">
                    <Mail className="w-5 h-5" /> Envoyer un message
                  </button>
                  <button className="w-full bg-accent/10 text-accent py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-accent hover:text-white transition-all">
                    <Calendar className="w-5 h-5" /> Planifier une visite
                  </button>
                </div>

                <div className="flex justify-between items-center mt-10 pt-8 border-t border-gray-100">
                  <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
                    <Heart className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase">Sauver</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase">Partager</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
                    <Printer className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase">Imprimer</span>
                  </button>
                </div>
              </div>

              <div className="bg-primary p-8 rounded-3xl shadow-lg text-white">
                <h3 className="font-display font-bold text-xl mb-4">Simulateur de prêt</h3>
                <p className="text-sm text-gray-300 mb-8">Estimez vos mensualités pour ce bien.</p>
                <div className="space-y-6">
                  <div className="text-3xl font-bold text-accent">5 842 € <span className="text-xs font-normal text-white/60">/ mois</span></div>
                  <button className="w-full bg-white/10 hover:bg-white/20 text-white py-4 rounded-xl font-bold transition-all border border-white/20">
                    Étudier mon financement
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PropertyDetail;
