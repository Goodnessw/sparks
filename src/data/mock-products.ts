import { Product, Category } from '@/types/product';
import productHeadphones from '@/assets/product-headphones.jpg';
import productSneakers from '@/assets/product-sneakers.jpg';
import productPhone from '@/assets/product-phone.jpg';

export const categories: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', productCount: 156 },
  { id: '2', name: 'Fashion', slug: 'fashion', productCount: 243 },
  { id: '3', name: 'Home & Garden', slug: 'home-garden', productCount: 89 },
  { id: '4', name: 'Sports & Outdoors', slug: 'sports-outdoors', productCount: 178 },
  { id: '5', name: 'Health & Beauty', slug: 'health-beauty', productCount: 134 },
  { id: '6', name: 'Toys & Games', slug: 'toys-games', productCount: 67 }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    slug: 'premium-wireless-headphones',
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviewCount: 2847,
    images: [productHeadphones],
    description: 'Experience premium sound quality with these wireless headphones featuring noise cancellation and premium build quality.',
    category: 'Electronics',
    tags: ['wireless', 'noise-cancelling', 'premium'],
    stock: 45,
    badges: ['DEAL', 'BESTSELLER']
  },
  {
    id: '2',
    name: 'Ultra Comfort Running Sneakers',
    slug: 'ultra-comfort-running-sneakers',
    price: 89.99,
    originalPrice: 149.99,
    rating: 4.6,
    reviewCount: 1563,
    images: [productSneakers],
    description: 'Lightweight running sneakers with advanced cushioning technology for maximum comfort during your workouts.',
    category: 'Fashion',
    tags: ['running', 'comfortable', 'lightweight'],
    stock: 32,
    badges: ['DEAL']
  },
  {
    id: '3',
    name: 'Flagship Smartphone Pro',
    slug: 'flagship-smartphone-pro',
    price: 699.99,
    originalPrice: 899.99,
    rating: 4.9,
    reviewCount: 4521,
    images: [productPhone],
    description: 'Latest flagship smartphone with advanced camera system, powerful processor, and premium design.',
    category: 'Electronics',
    tags: ['smartphone', 'flagship', 'premium'],
    stock: 23,
    badges: ['NEW', 'DEAL']
  },
  {
    id: '4',
    name: 'Smart Fitness Watch',
    slug: 'smart-fitness-watch',
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.5,
    reviewCount: 892,
    images: [productPhone], // Using phone image as placeholder
    description: 'Track your fitness goals with this advanced smartwatch featuring heart rate monitoring and GPS.',
    category: 'Electronics',
    tags: ['fitness', 'smartwatch', 'health'],
    stock: 67,
    badges: ['BESTSELLER']
  },
  {
    id: '5',
    name: 'Professional Gaming Mouse',
    slug: 'professional-gaming-mouse',
    price: 49.99,
    originalPrice: 79.99,
    rating: 4.7,
    reviewCount: 1234,
    images: [productHeadphones], // Using headphones image as placeholder
    description: 'High-precision gaming mouse with customizable RGB lighting and programmable buttons.',
    category: 'Electronics',
    tags: ['gaming', 'rgb', 'precision'],
    stock: 89,
    badges: ['DEAL']
  },
  {
    id: '6',
    name: 'Organic Cotton T-Shirt',
    slug: 'organic-cotton-tshirt',
    price: 24.99,
    originalPrice: 39.99,
    rating: 4.4,
    reviewCount: 567,
    images: [productSneakers], // Using sneakers image as placeholder
    description: 'Comfortable organic cotton t-shirt available in multiple colors and sizes.',
    category: 'Fashion',
    tags: ['organic', 'cotton', 'comfortable'],
    stock: 156,
    badges: ['NEW']
  },
  {
    id: '7',
    name: 'Bluetooth Speaker Pro',
    slug: 'bluetooth-speaker-pro',
    price: 129.99,
    originalPrice: 179.99,
    rating: 4.6,
    reviewCount: 789,
    images: [productHeadphones],
    description: 'Portable Bluetooth speaker with exceptional sound quality and waterproof design.',
    category: 'Electronics',
    tags: ['bluetooth', 'waterproof', 'portable'],
    stock: 42,
    badges: ['BESTSELLER', 'DEAL']
  },
  {
    id: '8',
    name: 'Designer Backpack',
    slug: 'designer-backpack',
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.3,
    reviewCount: 345,
    images: [productSneakers],
    description: 'Stylish and functional backpack perfect for work, travel, or daily use.',
    category: 'Fashion',
    tags: ['backpack', 'designer', 'functional'],
    stock: 78,
    badges: ['DEAL']
  }
];

// Flash sale products (subset of products with special deals)
export const flashSaleProducts = mockProducts.filter(p => p.badges?.includes('DEAL')).slice(0, 4);

// Featured products (high-rated bestsellers)
export const featuredProducts = mockProducts
  .filter(p => p.badges?.includes('BESTSELLER') || p.rating >= 4.7)
  .slice(0, 6);