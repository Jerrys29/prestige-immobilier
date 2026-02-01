
import { Property } from './types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Villa contemporaine avec vue mer panoramique',
    type: 'Villa',
    status: 'sale',
    price: 1250000,
    location: 'Mont Boron, Nice',
    city: 'Nice',
    zipCode: '06300',
    surface: 250,
    rooms: 7,
    bedrooms: 5,
    bathrooms: 3,
    landSurface: 1200,
    description: 'Exceptionnelle villa contemporaine située sur les hauteurs du Mont Boron. Offrant une vue mer imprenable, elle dispose de prestations haut de gamme et d\'une piscine à débordement.',
    features: ['Piscine', 'Vue Mer', 'Garage', 'Terrasse', 'Climatisation'],
    images: [
      'https://picsum.photos/id/1015/1200/800',
      'https://picsum.photos/id/1016/1200/800',
      'https://picsum.photos/id/1018/1200/800'
    ],
    exclusive: true,
    new: true,
    ref: 'PR-9821',
    coordinates: [43.6961, 7.2718],
    energyClass: 'B',
    gesClass: 'A',
    agent: {
      name: 'Sophie Martin',
      role: 'Directrice d\'agence',
      photo: 'https://picsum.photos/id/1027/200/200',
      phone: '06 12 34 56 78'
    }
  },
  {
    id: '2',
    title: 'Appartement de luxe Haussmannien',
    type: 'Apartment',
    status: 'sale',
    price: 890000,
    location: 'Cimiez, Nice',
    city: 'Nice',
    zipCode: '06000',
    surface: 145,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 2,
    description: 'Magnifique appartement au cœur de Cimiez. Parquet d\'origine, moulures et cheminées pour ce bien d\'exception dans un immeuble bourgeois.',
    features: ['Balcon', 'Cave', 'Ascenseur', 'Hauts plafonds'],
    images: [
      'https://picsum.photos/id/1029/1200/800',
      'https://picsum.photos/id/1031/1200/800'
    ],
    exclusive: false,
    new: true,
    ref: 'PR-4521',
    coordinates: [43.7181, 7.2741],
    energyClass: 'C',
    gesClass: 'C',
    agent: {
      name: 'Marc Dubois',
      role: 'Conseiller Prestige',
      photo: 'https://picsum.photos/id/1005/200/200',
      phone: '06 98 76 54 32'
    }
  },
  {
    id: '3',
    title: 'Penthouse Moderne avec terrasse roof-top',
    type: 'Penthouse',
    status: 'sale',
    price: 2800000,
    location: 'La Croisette, Cannes',
    city: 'Cannes',
    zipCode: '06400',
    surface: 180,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 3,
    description: 'Un bien unique sur la Croisette. Terrasse de 100m² offrant une vue panoramique sur les îles de Lérins.',
    features: ['Jacuzzi', 'Roof-top', 'Domotique', 'Parking VIP'],
    images: [
      'https://picsum.photos/id/1043/1200/800',
      'https://picsum.photos/id/1044/1200/800'
    ],
    exclusive: true,
    new: false,
    ref: 'PR-1122',
    coordinates: [43.5503, 7.0128],
    energyClass: 'A',
    gesClass: 'A',
    agent: {
      name: 'Sophie Martin',
      role: 'Directrice d\'agence',
      photo: 'https://picsum.photos/id/1027/200/200',
      phone: '06 12 34 56 78'
    }
  },
  {
    id: '4',
    title: 'Loft industriel rénové',
    type: 'Loft',
    status: 'rent',
    price: 3500,
    location: 'Le Port, Nice',
    city: 'Nice',
    zipCode: '06300',
    surface: 120,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 2,
    description: 'Design industriel pur pour ce loft traversant au port de Nice. Larges baies vitrées et volumes impressionnants.',
    features: ['Cuisine US', 'Meublé', 'Climatisation'],
    images: [
      'https://picsum.photos/id/1050/1200/800',
      'https://picsum.photos/id/1051/1200/800'
    ],
    exclusive: false,
    new: true,
    ref: 'LR-0091',
    coordinates: [43.6983, 7.2858],
    energyClass: 'B',
    gesClass: 'B',
    agent: {
      name: 'Lucie Bernard',
      role: 'Gestion Locative',
      photo: 'https://picsum.photos/id/1011/200/200',
      phone: '06 22 33 44 55'
    }
  }
];

export const NEIGHBORHOODS = [
  { name: 'Nice Centre', count: 127, image: 'https://picsum.photos/id/102/600/400' },
  { name: 'Cimiez', count: 45, image: 'https://picsum.photos/id/103/600/400' },
  { name: 'Nice Port', count: 38, image: 'https://picsum.photos/id/104/600/400' },
  { name: 'Villefranche', count: 23, image: 'https://picsum.photos/id/106/600/400' },
  { name: 'Cannes', count: 89, image: 'https://picsum.photos/id/111/600/400' }
];

export const SERVICES = [
  { title: 'Achat immobilier', description: 'Trouvez le bien idéal parmi notre sélection exclusive.', icon: 'Home' },
  { title: 'Vente de bien', description: 'Estimez et vendez votre bien au meilleur prix.', icon: 'Tag' },
  { title: 'Location', description: 'Gestion locative et recherche de locataires qualifiés.', icon: 'Key' },
  { title: 'Estimation gratuite', description: 'Obtenez une valeur précise sous 48h.', icon: 'BarChart' }
];
