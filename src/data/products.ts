export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  bestSeller?: boolean;
  newArrival?: boolean;
  colors?: string[];
  sizes?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Robe de Soirée Élégante",
    description: "Une magnifique robe de soirée avec des détails en dentelle pour poupées de collection.",
    price: 24.99,
    image: "https://images.pexels.com/photos/6069544/pexels-photo-6069544.jpeg",
    category: "Robes",
    rating: 4.8,
    reviews: 125,
    bestSeller: true,
    colors: ["Rouge", "Bleu nuit", "Doré"],
    sizes: ["Petit", "Moyen"]
  },
  {
    id: 2,
    name: "Ensemble Casual Chic",
    description: "Un ensemble deux pièces tendance parfait pour les sorties décontractées.",
    price: 19.99,
    image: "https://images.pexels.com/photos/6069552/pexels-photo-6069552.jpeg",
    category: "Ensembles",
    rating: 4.5,
    reviews: 89,
    newArrival: true,
    colors: ["Rose", "Blanc", "Lilas"],
    sizes: ["Petit", "Moyen", "Grand"]
  },
  {
    id: 3,
    name: "Manteau d'Hiver Douillet",
    description: "Un manteau élégant avec doublure en fourrure synthétique pour les jours froids.",
    price: 29.99,
    image: "https://images.pexels.com/photos/6069541/pexels-photo-6069541.jpeg",
    category: "Manteaux",
    rating: 4.7,
    reviews: 56,
    colors: ["Beige", "Gris", "Noir"],
    sizes: ["Petit", "Moyen"]
  },
  {
    id: 4,
    name: "Tenue de Bal Princesse",
    description: "Une robe de bal majestueuse avec jupe volumineuse et détails perlés.",
    price: 34.99,
    image: "https://images.pexels.com/photos/7679725/pexels-photo-7679725.jpeg",
    category: "Robes",
    rating: 4.9,
    reviews: 143,
    bestSeller: true,
    colors: ["Bleu ciel", "Rose poudré", "Blanc cassé"],
    sizes: ["Petit", "Moyen"]
  },
  {
    id: 5,
    name: "Ensemble Sportif Tendance",
    description: "Un ensemble sportif moderne avec sweat et pantalon assorti.",
    price: 22.99,
    image: "https://images.pexels.com/photos/5691848/pexels-photo-5691848.jpeg",
    category: "Sport",
    rating: 4.4,
    reviews: 37,
    newArrival: true,
    colors: ["Gris chiné", "Noir", "Bleu marine"],
    sizes: ["Petit", "Moyen", "Grand"]
  },
  {
    id: 6,
    name: "Accessoires Assortis Deluxe",
    description: "Un ensemble d'accessoires comprenant sacs, chapeaux et bijoux assortis.",
    price: 15.99,
    image: "https://images.pexels.com/photos/7522359/pexels-photo-7522359.jpeg",
    category: "Accessoires",
    rating: 4.6,
    reviews: 72,
    colors: ["Multicolore"],
    sizes: ["Unique"]
  },
  {
    id: 7,
    name: "Pyjama Party Collection",
    description: "Des pyjamas doux et confortables pour les soirées pyjama de vos poupées.",
    price: 17.99,
    image: "https://images.pexels.com/photos/6069535/pexels-photo-6069535.jpeg",
    category: "Nuit",
    rating: 4.7,
    reviews: 49,
    colors: ["Rose", "Bleu pastel", "Lilas"],
    sizes: ["Petit", "Moyen"]
  },
  {
    id: 8,
    name: "Ensemble Mariage Luxueux",
    description: "Une robe de mariée somptueuse avec voile et accessoires coordonnés.",
    price: 39.99,
    image: "https://images.pexels.com/photos/5691849/pexels-photo-5691849.jpeg",
    category: "Mariage",
    rating: 5.0,
    reviews: 87,
    bestSeller: true,
    colors: ["Blanc", "Ivoire", "Champagne"],
    sizes: ["Petit", "Moyen"]
  }
];

export const categories = [
  { id: 1, name: "Robes", count: 12 },
  { id: 2, name: "Ensembles", count: 8 },
  { id: 3, name: "Manteaux", count: 6 },
  { id: 4, name: "Accessoires", count: 15 },
  { id: 5, name: "Mariage", count: 5 },
  { id: 6, name: "Sport", count: 7 },
  { id: 7, name: "Nuit", count: 9 }
];

export const testimonials = [
  {
    id: 1,
    name: "Sophie Dubois",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    comment: "Les vêtements sont d'une qualité exceptionnelle ! Mes poupées n'ont jamais été aussi élégantes.",
    rating: 5
  },
  {
    id: 2,
    name: "Marie Laurent",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    comment: "Service client remarquable et délais de livraison rapides. Je recommande vivement !",
    rating: 5
  },
  {
    id: 3,
    name: "Émilie Moreau",
    avatar: "https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg",
    comment: "Les détails des vêtements sont incroyables, on voit que c'est fait avec passion.",
    rating: 4
  }
];

export const featuredCollections = [
  {
    id: 1,
    title: "Collection Printemps",
    description: "Des tenues fraîches et colorées pour accueillir les beaux jours",
    image: "https://images.pexels.com/photos/6069549/pexels-photo-6069549.jpeg"
  },
  {
    id: 2,
    title: "Édition Limitée Gala",
    description: "Des créations exclusives pour les événements les plus prestigieux",
    image: "https://images.pexels.com/photos/7681559/pexels-photo-7681559.jpeg"
  },
  {
    id: 3,
    title: "Essentiels Quotidiens",
    description: "Des pièces intemporelles pour tous les jours",
    image: "https://images.pexels.com/photos/6153986/pexels-photo-6153986.jpeg"
  }
];
