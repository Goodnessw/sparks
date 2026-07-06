import { create } from 'zustand';
import { FilterState, SortState } from '@/types/filters';

interface FilterStore extends FilterState, SortState {
  // Filter actions
  setCategories: (categories: string[]) => void;
  addCategory: (category: string) => void;
  removeCategory: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setRating: (rating: number) => void;
  setInStock: (inStock: boolean) => void;
  setOnSale: (onSale: boolean) => void;
  setFreeShipping: (freeShipping: boolean) => void;
  setSearchQuery: (query: string) => void;
  
  // Sort actions
  setSortBy: (sortBy: SortState['sortBy']) => void;
  
  // Utility actions
  clearFilters: () => void;
  getActiveFilterCount: () => number;
  isFiltersActive: () => boolean;
}

const initialState: FilterState & SortState = {
  categories: [],
  priceRange: [0, 1000],
  rating: 0,
  inStock: false,
  onSale: false,
  freeShipping: false,
  searchQuery: '',
  sortBy: 'featured'
};

export const useFilterStore = create<FilterStore>((set, get) => ({
  ...initialState,
  
  // Filter actions
  setCategories: (categories) => set({ categories }),
  
  addCategory: (category) => {
    const current = get().categories;
    if (!current.includes(category)) {
      set({ categories: [...current, category] });
    }
  },
  
  removeCategory: (category) => {
    set({ categories: get().categories.filter(c => c !== category) });
  },
  
  setPriceRange: (priceRange) => set({ priceRange }),
  setRating: (rating) => set({ rating }),
  setInStock: (inStock) => set({ inStock }),
  setOnSale: (onSale) => set({ onSale }),
  setFreeShipping: (freeShipping) => set({ freeShipping }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  
  // Sort actions
  setSortBy: (sortBy) => set({ sortBy }),
  
  // Utility actions
  clearFilters: () => set(initialState),
  
  getActiveFilterCount: () => {
    const state = get();
    let count = 0;
    
    if (state.categories.length > 0) count++;
    if (state.priceRange[0] > 0 || state.priceRange[1] < 1000) count++;
    if (state.rating > 0) count++;
    if (state.inStock) count++;
    if (state.onSale) count++;
    if (state.freeShipping) count++;
    if (state.searchQuery) count++;
    
    return count;
  },
  
  isFiltersActive: () => {
    return get().getActiveFilterCount() > 0;
  }
}));