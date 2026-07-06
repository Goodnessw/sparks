import { Product } from '@/types/product';
import { FilterState, SortState } from '@/types/filters';

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  return products.filter(product => {
    // Category filter
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false;
    }
    
    // Price range filter
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
      return false;
    }
    
    // Rating filter
    if (filters.rating > 0 && product.rating < filters.rating) {
      return false;
    }
    
    // In stock filter
    if (filters.inStock && product.stock === 0) {
      return false;
    }
    
    // On sale filter
    if (filters.onSale && !product.originalPrice) {
      return false;
    }
    
    // Free shipping filter (mock logic - assuming orders over $25 get free shipping)
    if (filters.freeShipping && product.price < 25) {
      return false;
    }
    
    // Search query filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const searchableText = [
        product.name,
        product.description,
        product.category,
        ...product.tags
      ].join(' ').toLowerCase();
      
      if (!searchableText.includes(query)) {
        return false;
      }
    }
    
    return true;
  });
}

export function sortProducts(products: Product[], sortBy: SortState['sortBy']): Product[] {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
      
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
      
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
      
    case 'newest':
      // Mock logic: products with 'NEW' badge first, then by ID (assuming higher ID = newer)
      return sorted.sort((a, b) => {
        const aIsNew = a.badges?.includes('NEW') ? 1 : 0;
        const bIsNew = b.badges?.includes('NEW') ? 1 : 0;
        if (aIsNew !== bIsNew) return bIsNew - aIsNew;
        return b.id.localeCompare(a.id);
      });
      
    case 'bestseller':
      // Products with 'BESTSELLER' badge first, then by review count
      return sorted.sort((a, b) => {
        const aIsBestseller = a.badges?.includes('BESTSELLER') ? 1 : 0;
        const bIsBestseller = b.badges?.includes('BESTSELLER') ? 1 : 0;
        if (aIsBestseller !== bIsBestseller) return bIsBestseller - aIsBestseller;
        return b.reviewCount - a.reviewCount;
      });
      
    case 'featured':
    default:
      // Default order with featured items first
      return sorted.sort((a, b) => {
        const aScore = (a.badges?.length || 0) + a.rating;
        const bScore = (b.badges?.length || 0) + b.rating;
        return bScore - aScore;
      });
  }
}