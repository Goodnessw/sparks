import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, WishlistItem } from '@/types/product';

interface WishlistStore {
  items: WishlistItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        const exists = get().items.some(item => item.product.id === product.id);
        if (!exists) {
          const newItem: WishlistItem = {
            id: `wishlist-${product.id}`,
            product,
            addedAt: new Date()
          };
          
          set(state => ({
            items: [...state.items, newItem]
          }));
        }
      },
      
      removeItem: (productId) => {
        set(state => ({
          items: state.items.filter(item => item.product.id !== productId)
        }));
      },
      
      isInWishlist: (productId) => {
        return get().items.some(item => item.product.id === productId);
      },
      
      clearWishlist: () => set({ items: [] })
    }),
    {
      name: 'sparrqle-wishlist'
    }
  )
);