import React, { useMemo } from 'react';
import { ProductGrid } from './ProductGrid';
import { Product } from '@/types/product';
import { useFilterStore } from '@/lib/store/filters';
import { filterProducts, sortProducts } from '@/lib/utils/productFilters';

interface FilteredProductGridProps {
  products: Product[];
  title?: string;
  className?: string;
}

export function FilteredProductGrid({ products, title, className = '' }: FilteredProductGridProps) {
  const filterState = useFilterStore();

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = filterProducts(products, filterState);
    return sortProducts(filtered, filterState.sortBy);
  }, [products, filterState]);

  return (
    <div className={className}>
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">{title}</h2>
          <div className="text-sm text-muted-foreground">
            {filteredAndSortedProducts.length} of {products.length} products
          </div>
        </div>
      )}
      <ProductGrid products={filteredAndSortedProducts} />
    </div>
  );
}