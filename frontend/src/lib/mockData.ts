export type Product = {
  id: string;
  name: string;
  weight: string;
  price: number;
  mrp: number;
  imageUrl: string;
};

export const bestsellers: Product[] = [
  {
    id: '1',
    name: 'Premium Sandalwood Incense Sticks (Agarbatti)',
    weight: '100g',
    price: 150,
    mrp: 180,
    imageUrl: 'bg-amber-100', // Using colors instead of images for initial layout
  },
  {
    id: '2',
    name: 'Pure Cow Ghee for Diya',
    weight: '500ml',
    price: 320,
    mrp: 350,
    imageUrl: 'bg-yellow-100',
  },
  {
    id: '3',
    name: 'Brass Kuber Diya Set of 2',
    weight: '2 Units',
    price: 299,
    mrp: 499,
    imageUrl: 'bg-orange-100',
  },
  {
    id: '4',
    name: 'Natural Camphor (Kapur) Tablets',
    weight: '50g',
    price: 85,
    mrp: 100,
    imageUrl: 'bg-gray-100',
  },
];

export const poojaEssentials: Product[] = [
  {
    id: '5',
    name: 'Ganga Jal - Holy Water',
    weight: '250ml',
    price: 60,
    mrp: 75,
    imageUrl: 'bg-blue-100',
  },
  {
    id: '6',
    name: 'Roli Kumkum Powder',
    weight: '40g',
    price: 45,
    mrp: 50,
    imageUrl: 'bg-red-100',
  },
  {
    id: '7',
    name: 'Cotton Wicks (Phool Batti)',
    weight: '100 Units',
    price: 30,
    mrp: 40,
    imageUrl: 'bg-slate-100',
  },
  {
    id: '8',
    name: 'Moli Kalawa Thread',
    weight: '3 Rolls',
    price: 55,
    mrp: 70,
    imageUrl: 'bg-rose-100',
  },
];
