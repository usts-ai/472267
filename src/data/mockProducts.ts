export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
}

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Sac à main élégant',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80',
    category: 'Accessoires',
    description: 'Sac à main moderne en cuir véritable',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 2,
    name: 'Montre connectée premium',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    category: 'Électronique',
    description: 'Montre intelligente avec suivi fitness',
    rating: 4.9,
    reviews: 89
  },
  {
    id: 3,
    name: 'Chaussures de sport',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    category: 'Mode',
    description: 'Chaussures confortables pour tous les jours',
    rating: 4.7,
    reviews: 256
  },
  {
    id: 4,
    name: 'Écouteurs sans fil',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    category: 'Électronique',
    description: 'Qualité audio exceptionnelle',
    rating: 4.6,
    reviews: 312
  },
  {
    id: 5,
    name: 'Lunettes de soleil',
    price: 59.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    category: 'Accessoires',
    description: 'Protection UV et style moderne',
    rating: 4.5,
    reviews: 178
  },
  {
    id: 6,
    name: 'Veste en jean',
    price: 69.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
    category: 'Mode',
    description: 'Veste décontractée et tendance',
    rating: 4.4,
    reviews: 203
  },
  {
    id: 7,
    name: 'Parfum signature',
    price: 79.99,
    originalPrice: 109.99,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
    category: 'Beauté',
    description: 'Fragrance unique et envoûtante',
    rating: 4.8,
    reviews: 145
  },
  {
    id: 8,
    name: 'Smartphone dernier cri',
    price: 699.99,
    originalPrice: 899.99,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    category: 'Électronique',
    description: 'Performance et design premium',
    rating: 4.9,
    reviews: 567
  }
];
