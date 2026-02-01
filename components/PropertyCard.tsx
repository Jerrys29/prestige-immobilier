
import React from 'react';
import { Property } from '../types';
import { Heart, MapPin, Maximize, Bed, Bath, ArrowRight } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  viewMode?: 'grid' | 'list';
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, viewMode = 'grid' }) => {
  const isList = viewMode === 'list';

  return (
    <article className={`group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex ${isList ? 'flex-row' : 'flex-col'}`}>
      <div className={`relative overflow-hidden ${isList ? 'w-1/3' : 'w-full h-64'}`}>
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {property.exclusive && (
            <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
              Exclusivité
            </span>
          )}
          {property.new && (
            <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
              Nouveau
            </span>
          )}
        </div>
        <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-accent hover:text-white transition-colors">
          <Heart className="w-4 h-4" />
        </button>
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <a 
            href={`#/property/${property.id}`}
            className="bg-white text-primary px-6 py-2 rounded-lg font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
             Voir le bien <ArrowRight className="w-4 h-4" />
           </a>
        </div>
      </div>

      <div className={`p-5 flex flex-col ${isList ? 'w-2/3' : 'w-full'}`}>
        <div className="flex justify-between items-start mb-2">
          <span className="text-[11px] text-gray-400 font-bold tracking-widest uppercase">{property.type} • Réf. {property.ref}</span>
        </div>
        
        <h3 className="text-lg font-display font-bold text-primary mb-2 line-clamp-1 group-hover:text-accent transition-colors">
          <a href={`#/property/${property.id}`}>{property.title}</a>
        </h3>

        <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
          <MapPin className="w-3 h-3 text-accent" />
          <span>{property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-gray-50 mb-4">
          <div className="flex flex-col items-center">
            <Maximize className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-xs font-bold text-primary">{property.surface} m²</span>
          </div>
          <div className="flex flex-col items-center">
            <Bed className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-xs font-bold text-primary">{property.bedrooms} ch.</span>
          </div>
          <div className="flex flex-col items-center">
            <Bath className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-xs font-bold text-primary">{property.bathrooms} sdb</span>
          </div>
        </div>

        <div className="flex justify-between items-center mt-auto">
          <span className="text-xl font-display font-bold text-primary">
            {property.price.toLocaleString('fr-FR')} €
            {property.status === 'rent' && <span className="text-xs font-normal text-gray-500"> / mois</span>}
          </span>
          <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
            property.status === 'sale' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
          }`}>
            {property.status === 'sale' ? 'À vendre' : 'À louer'}
          </span>
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;
