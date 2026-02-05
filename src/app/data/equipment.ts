export type SportType = 'foam' | 'kayak' | 'bodyboard' | 'wetsuit';

export interface Equipment {
  id: string;
  name: string;
  image: string;
  type: SportType;
  price: number;
  location: string;
  distance: number;
  available: boolean;
  insurance: boolean;
  featured?: boolean;
}

export const locations = [
  'Agadir, Morocco',
  'Essaouira, Morocco',
  'Taghazout, Morocco',
  'Casablanca, Morocco'
];

export const equipment: Equipment[] = [
  {
    id: '1',
    name: 'Bic Malibu 7.9',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400&h=300&fit=crop',
    type: 'foam',
    price: 100,
    location: 'Agadir, Morocco',
    distance: 1.2,
    available: true,
    insurance: true,
    featured: true
  },
  {
    id: '2',
    name: 'Foam Surfboard 8.0',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
    type: 'foam',
    price: 80,
    location: 'Agadir, Morocco',
    distance: 0.8,
    available: true,
    insurance: true,
    featured: true
  },
  {
    id: '3',
    name: 'Beginner Longboard 9.0',
    image: 'https://images.unsplash.com/photo-1587994872358-cda48c0dd7ca?w=400&h=300&fit=crop',
    type: 'foam',
    price: 100,
    location: 'Agadir, Morocco',
    distance: 2.1,
    available: true,
    insurance: true
  },
  {
    id: '4',
    name: 'Soft Top Board 7.6',
    image: 'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=400&h=300&fit=crop',
    type: 'foam',
    price: 75,
    location: 'Agadir, Morocco',
    distance: 1.5,
    available: true,
    insurance: true
  },
  {
    id: '5',
    name: 'Ocean Kayak Pro',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    type: 'kayak',
    price: 60,
    location: 'Agadir, Morocco',
    distance: 3.5,
    available: true,
    insurance: false
  },
  {
    id: '6',
    name: 'Double Kayak Adventure',
    image: 'https://images.unsplash.com/photo-1503457574462-bd27054394c1?w=400&h=300&fit=crop',
    type: 'kayak',
    price: 90,
    location: 'Essaouira, Morocco',
    distance: 5.2,
    available: false,
    insurance: true
  },
  {
    id: '7',
    name: 'Touring Kayak',
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop',
    type: 'kayak',
    price: 70,
    location: 'Taghazout, Morocco',
    distance: 8.3,
    available: true,
    insurance: true
  },
  {
    id: '8',
    name: 'Pro Bodyboard XL',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop',
    type: 'bodyboard',
    price: 35,
    location: 'Agadir, Morocco',
    distance: 1.8,
    available: true,
    insurance: false
  },
  {
    id: '9',
    name: 'Beginner Bodyboard',
    image: 'https://images.unsplash.com/photo-1436891436013-5d15bab4b3c2?w=400&h=300&fit=crop',
    type: 'bodyboard',
    price: 25,
    location: 'Agadir, Morocco',
    distance: 2.0,
    available: true,
    insurance: false
  },
  {
    id: '10',
    name: 'Premium Wetsuit 3/2mm',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&h=300&fit=crop',
    type: 'wetsuit',
    price: 40,
    location: 'Agadir, Morocco',
    distance: 0.9,
    available: true,
    insurance: false
  },
  {
    id: '11',
    name: 'Winter Wetsuit 5/4mm',
    image: 'https://images.unsplash.com/photo-1582550945154-66ea8fff25e1?w=400&h=300&fit=crop',
    type: 'wetsuit',
    price: 50,
    location: 'Essaouira, Morocco',
    distance: 6.5,
    available: false,
    insurance: true
  },
  {
    id: '12',
    name: 'Summer Wetsuit 2/1mm',
    image: 'https://images.unsplash.com/photo-1580365728909-cbc401de2b7a?w=400&h=300&fit=crop',
    type: 'wetsuit',
    price: 30,
    location: 'Taghazout, Morocco',
    distance: 7.8,
    available: true,
    insurance: false
  }
];
